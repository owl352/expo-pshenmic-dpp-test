import { registerRootComponent } from 'expo';
import { install } from 'react-native-quick-crypto';
// @ts-ignore
import { fetch as f, Headers, Request, Response } from "react-native-fetch-api"

install()

global.fetch = (...args: any[]) =>
  f(args[0], { reactNative: { __nativeResponseType: 'text' }, ...args[1]})

global.Headers = Headers;
global.Request = Request;
global.Response = Response;


import App from './App';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
