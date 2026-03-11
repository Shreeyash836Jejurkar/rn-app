/**
 * @format
 */

import { ScriptManager, Script } from '@callstack/repack/client';
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

// Resolver for remote chunks: dev server in __DEV__, CDN in production
ScriptManager.shared.addResolver(async (scriptId, caller) => {
  if (__DEV__) {
    return {
      url: Script.getDevServerURL(scriptId),
      cache: false,
    };
  }
  return {
    url: Script.getRemoteURL(`https://your-cdn.example/assets/${scriptId}`),
  };
});

AppRegistry.registerComponent(appName, () => App);
