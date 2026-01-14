const path = require('path');
const { defineConfig } = require('@rspack/cli');
const { rspack } = require('@rspack/core');
const ReactRefreshPlugin = require('@rspack/plugin-react-refresh');

const isDev = process.env.NODE_ENV === 'development';

module.exports = defineConfig({
  entry: {
    main: './src/index.tsx',
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].[contenthash].js',
    publicPath: isDev ? 'http://localhost:3000/' : 'auto',
    clean: true,
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
    alias: {
      // CRITICAL: API interception - MUST come BEFORE @/src/utils
      '@/src/utils/api': path.resolve(__dirname, './src/bff/langfuse-api/index.ts'),

      // Langfuse shared package
      '@langfuse/shared': path.resolve(__dirname, '../vendor/langfuse/packages/shared/src/index.ts'),

      // Additional Langfuse imports (discovered from exploration)
      '@/src/components': path.resolve(__dirname, '../vendor/langfuse/web/src/components'),
      '@/src/features': path.resolve(__dirname, '../vendor/langfuse/web/src/features'),
      '@/src/utils': path.resolve(__dirname, '../vendor/langfuse/web/src/utils'),
      '@/src/styles': path.resolve(__dirname, '../vendor/langfuse/web/src/styles'),
      '@/src/hooks': path.resolve(__dirname, '../vendor/langfuse/web/src/hooks'),
      '@/src/server': path.resolve(__dirname, '../vendor/langfuse/web/src/server'),
      '@': path.resolve(__dirname, '../vendor/langfuse/web'),

      // Host app alias
      '~': path.resolve(__dirname, 'src'),
    },
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx|ts|tsx)$/,
        use: [
          {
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
                    refresh: isDev,
                  },
                },
              },
            },
          },
        ],
      },
      {
        test: /\.css$/,
        use: [
          { loader: 'style-loader' },
          { loader: 'css-loader' },
          { loader: 'postcss-loader' },
        ],
        type: 'javascript/auto',
      },
    ],
  },
  plugins: [
    new rspack.HtmlRspackPlugin({
      template: './public/index.html',
    }),
    isDev && new ReactRefreshPlugin(),
    new rspack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
      'process.env.BFF_URL': JSON.stringify(process.env.BFF_URL || 'http://localhost:3001'),
    }),
    new rspack.container.ModuleFederationPlugin({
      name: 'host',
      remotes: {
        // Reference the Langfuse remote
        langfuseRemote: isDev
          ? 'langfuseRemote@http://localhost:3002/remoteEntry.js'
          : 'langfuseRemote@/remotes/langfuseRemote/remoteEntry.js',
      },
      shared: {
        // CRITICAL: Share these as singletons to avoid hook/query client duplication
        react: {
          singleton: true,
          requiredVersion: '^19.0.0',
          eager: true,
        },
        'react-dom': {
          singleton: true,
          requiredVersion: '^19.0.0',
          eager: true,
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
          requiredVersion: '^2.2.2',
          eager: true,
        },
        zod: {
          singleton: true,
          requiredVersion: '^3.25.62',
        },
      },
    }),
  ].filter(Boolean),
  devServer: {
    port: 3000,
    hot: true,
    historyApiFallback: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },
  optimization: {
    splitChunks: {
      chunks: 'all',
    },
  },
});
