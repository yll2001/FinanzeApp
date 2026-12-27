const path = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Ikonat e Jetpack Compose janë Android vector drawables (assets/drawables).
config.resolver.assetExts.push('xml');

// Parapamja për artifacts: i njëjti kod i aplikacionit, por pa adresa shfletuesi (shih preview/).
if (process.env.EXPO_PUBLIC_PREVIEW_KIT) {
  const preview = (file) => ({ type: 'sourceFile', filePath: path.join(__dirname, 'preview', file) });
  config.resolver.resolveRequest = (context, name, platform) => {
    if (name === 'expo-router/entry-classic') return preview('entry.tsx');
    if (name === './useLinking' && context.originModulePath.includes('expo-router')) return preview('use-linking.js');
    if (name.endsWith('/browserHistoryAdapter')) return context.resolveRequest(context, `${name}.native.js`, platform);
    return context.resolveRequest(context, name, platform);
  };
}

module.exports = config;
