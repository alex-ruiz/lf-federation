const path = require('path');
const { rspack } = require('@rspack/core');

const isDev = process.env.NODE_ENV === 'development';

module.exports = {
  entry: './src/index.ts',
  mode: isDev ? 'development' : 'production',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].[contenthash].js',
    publicPath: isDev ? 'http://localhost:3002/' : 'auto',
    clean: true,
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
    fallback: {
      fs: false,
      stream: false,
      zlib: false,
      path: false,
      crypto: false,
      buffer: false,
    },
    alias: {
      // Process polyfill - must be first to take precedence
      'process/browser': require.resolve('process/browser'),

      // CRITICAL: API interception - same as host
      '@/src/utils/api': path.resolve(__dirname, './src/api-gateway-client.ts'),

      // Langfuse shared package - use wrapper to add missing exports
      '@langfuse/shared': path.resolve(__dirname, './src/langfuse-shared-wrapper.ts'),

      // PostHog analytics - disable with shim (no-op implementation)
      '@/src/features/posthog-analytics/usePostHogClientCapture': path.resolve(__dirname, './src/langfuse-shims.ts'),

      // Langfuse imports
      '@/src/components': path.resolve(__dirname, '../vendor/langfuse/web/src/components'),
      '@/src/features': path.resolve(__dirname, '../vendor/langfuse/web/src/features'),
      '@/src/utils': path.resolve(__dirname, '../vendor/langfuse/web/src/utils'),
      '@/src/styles': path.resolve(__dirname, '../vendor/langfuse/web/src/styles'),
      '@/src/hooks': path.resolve(__dirname, '../vendor/langfuse/web/src/hooks'),
      '@/src/server': path.resolve(__dirname, '../vendor/langfuse/web/src/server'),
      '@/src/constants': path.resolve(__dirname, '../vendor/langfuse/web/src/constants'),
      '@/src/ee': path.resolve(__dirname, '../vendor/langfuse/web/src/ee'),
      '@': path.resolve(__dirname, '../vendor/langfuse/web'),
    },
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx|ts|tsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'builtin:swc-loader',
          options: {
            jsc: {
              parser: {
                syntax: 'typescript',
                tsx: true,
              },
              transform: {
                react: {
                  runtime: 'automatic',
                  development: isDev,
                },
              },
            },
          },
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader', 'postcss-loader'],
        type: 'javascript/auto',
      },
    ],
  },
  plugins: [
    new rspack.ProvidePlugin({
      process: 'process/browser',
    }),
    new rspack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
      'process.env.BFF_URL': JSON.stringify(process.env.BFF_URL || 'http://localhost:3001'),
      'process.env.NEXTAUTH_URL': JSON.stringify('http://localhost:3000'),
      'process.env.NEXT_PUBLIC_GATEWAY_URL': JSON.stringify('http://localhost:8080'),
    }),
    new rspack.container.ModuleFederationPlugin({
      name: 'langfuseRemote',
      filename: 'remoteEntry.js',
      exposes: {
        './TracesTableStandalone': './src/components/TracesTableStandalone.tsx',
        './SmartTracesTable': './src/components/SmartTracesTable.tsx',
        './SmartTracesChart': './src/components/SmartTracesChart.tsx',
        './SimpleTest': './src/components/SimpleTest.tsx',
        //
        './ui/Button': '../vendor/langfuse/web/src/components/ui/button.tsx',
        './ui/Badge': '../vendor/langfuse/web/src/components/ui/badge.tsx',
        './ui/Card': '../vendor/langfuse/web/src/components/ui/card.tsx',
        './ui/Alert': '../vendor/langfuse/web/src/components/ui/alert.tsx',
        './ui/Input': '../vendor/langfuse/web/src/components/ui/input.tsx',
        './ui/Label': '../vendor/langfuse/web/src/components/ui/label.tsx',
        './ui/Skeleton': '../vendor/langfuse/web/src/components/ui/skeleton.tsx',
        './ui/Separator': '../vendor/langfuse/web/src/components/ui/separator.tsx',
        './ui/Tooltip': '../vendor/langfuse/web/src/components/ui/tooltip.tsx',
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: '19.2.3',
          eager: true,
        },
        'react-dom': {
          singleton: true,
          requiredVersion: '19.2.3',
          eager: true,
        },
        'react-router-dom': {
          singleton: true,
          requiredVersion: '^7.12.0',
        },
        'use-query-params': {
          singleton: true,
          requiredVersion: '^2.2.2',
        },
        '@tanstack/react-query': {
          singleton: true,
          requiredVersion: '^5.85.1',
          eager: true,
        },
        '@trpc/client': {
          singleton: true,
          requiredVersion: '^11.8.0',
          eager: true,
        },
        '@trpc/react-query': {
          singleton: true,
          requiredVersion: '^11.8.0',
          eager: true,
        },
        superjson: {
          singleton: true,
          requiredVersion: '2.2.2',
          eager: true,
        },
        zod: {
          singleton: true,
          requiredVersion: '^3.25.62',
        },
      },
    }),
  ],
  devServer: {
    port: 3002,
    hot: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'X-Requested-With, content-type, Authorization',
    },
  },
};
