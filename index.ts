import "@stardazed/streams-polyfill";
import 'text-encoding';
import "@azure/core-asynciterator-polyfill";
import {polyfillGlobal} from "react-native/Libraries/Utilities/PolyfillFunctions"
import { ReadableStream, TransformStream } from "web-streams-polyfill"
import { TextEncoderStream, TextDecoderStream } from "@stardazed/streams-text-encoding"
import { fetch, Headers, Request, Response } from "react-native-fetch-api"

polyfillGlobal("ReadableStream", () => ReadableStream);
polyfillGlobal("TransformStream", () => TransformStream);
polyfillGlobal("TextEncoderStream", () => TextEncoderStream);
polyfillGlobal("TextDecoderStream", () => TextDecoderStream);
polyfillGlobal(
  "fetch",
  () =>
    (...args: any[]) =>
      fetch(args[0], { ...args[1], reactNative: { __nativeResponseType: 'base64' } })
);
polyfillGlobal("Headers", () => Headers);
polyfillGlobal("Request", () => Request);
polyfillGlobal("Response", () => Response);

import { registerRootComponent } from 'expo';

import App from './App';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
