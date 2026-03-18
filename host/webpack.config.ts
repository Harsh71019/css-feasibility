import path from 'path';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import { container } from 'webpack';
import 'webpack-dev-server';

const { ModuleFederationPlugin } = container;

const config = {
  entry: './src/index.tsx',
  mode: 'development' as const,
  devServer: {
    port: 3000,
    hot: true,
    headers: { 'Access-Control-Allow-Origin': '*' },
    historyApiFallback: true,
  },
  output: {
    publicPath: 'http://localhost:3000/',
    clean: true,
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js', '.jsx', '.css'],
    alias: {
      '@shared': path.resolve(__dirname, '../shared'),
    },
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
      {
        test: /\.module\.css$/,
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: {
              modules: {
                localIdentName: '[name]__[local]--[hash:base64:5]',
              },
            },
          },
        ],
      },
      {
        test: /\.css$/,
        exclude: /\.module\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'host',
      filename: 'remoteEntry.js',
      remotes: {
        mfeCssSwap: 'mfeCssSwap@http://localhost:3001/remoteEntry.js',
        mfeScss: 'mfeScss@http://localhost:3002/remoteEntry.js',
        mfeCssVars: 'mfeCssVars@http://localhost:3003/remoteEntry.js',
        mfeCssModules: 'mfeCssModules@http://localhost:3004/remoteEntry.js',
        mfeTailwind: 'mfeTailwind@http://localhost:3005/remoteEntry.js',
      },
      shared: {
        react: { singleton: true, requiredVersion: '^18.2.0', eager: true },
        'react-dom': { singleton: true, requiredVersion: '^18.2.0', eager: true },
      },
    }),
    new HtmlWebpackPlugin({
      template: './public/index.html',
    }),
  ],
};

export default config;
