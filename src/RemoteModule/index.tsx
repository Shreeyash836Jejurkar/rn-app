import React  from 'react';
import { Text } from 'react-native';

const Component = React.lazy(() =>
  import(/* webpackChunkName: "src_RemoteModule_RemoteModule_tsx" */ './RemoteModule')
);

export default () => (
    <React.Suspense fallback={<Text>Loading...</Text>}>
        <Component />
    </React.Suspense>
)