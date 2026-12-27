import { useLinking as useNativeLinking } from 'expo-router/build/fork/useLinking.native.js';

const subscribe = () => () => {};
const getInitialURL = () => '/';

/** Brenda një artifact nuk ka adresa të shfletuesit: historiku mbahet në kujtesë, si në telefon. */
export const useLinking = (ref, options) => useNativeLinking(ref, { ...options, getInitialURL, subscribe });
