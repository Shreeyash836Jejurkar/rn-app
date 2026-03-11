import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import * as Repack from '@callstack/repack';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const require = createRequire(import.meta.url);
const appJson = require('./app.json');
const platform = process.env.PLATFORM ?? 'ios';

// Re.Pack extraChunks expects RegExp; build from app.json string arrays
const toChunkRegExp = (names) =>
  new RegExp(`^(${names.map((n) => String(n).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})$`);

/**
 * Rspack configuration enhanced with Re.Pack defaults for React Native.
 *
 * Learn about Rspack configuration: https://rspack.dev/config/
 * Learn about Re.Pack configuration: https://re-pack.dev/docs/guides/configuration
 */

export default Repack.defineRspackConfig({
  context: __dirname,
  entry: './index.js',
  resolve: {
    ...Repack.getResolveOptions(),
  },
  module: {
    rules: [
      {
        test: /\.[cm]?[jt]sx?$/,
        type: 'javascript/auto',
        use: {
          loader: '@callstack/repack/babel-swc-loader',
          parallel: true,
          options: {},
        },
      },
      ...Repack.getAssetTransformRules(),
    ],
  },
  plugins: [
    new Repack.RepackPlugin({
      extraChunks: [
        {
          include: toChunkRegExp(appJson.localChunks ?? []),
          type: 'local',
        },
        {
          include: toChunkRegExp(appJson.remoteChunks ?? []),
          type: 'remote',
          outputPath: path.join(__dirname, 'build', 'output', platform, 'remote'),
        },
      ],
    }),
  ],
});
