const HtmlWebpackPlugin = require("html-webpack-plugin");
const fs = require("fs");
const path = require("path");

class CopyStylesheetPlugin {
  apply(compiler) {
    compiler.hooks.thisCompilation.tap("CopyStylesheetPlugin", (compilation) => {
      compilation.hooks.processAssets.tap(
        {
          name: "CopyStylesheetPlugin",
          stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL,
        },
        () => {
          const stylesheet = fs.readFileSync(
            path.resolve(__dirname, "src/style.css")
          );
          compilation.emitAsset(
            "style.css",
            new compiler.webpack.sources.RawSource(stylesheet)
          );
        }
      );
    });
  }
}

module.exports = {
  mode: "development",
  entry: "./src/script.js",
  plugins: [
    new HtmlWebpackPlugin({
      template: "src/index.html",
      favicon: "./src/favicon.ico",
      inject: false,
    }),
    new CopyStylesheetPlugin(),
  ],
  output: {
    clean: true,
    libraryTarget: "window",
    filename: "script.js",
  },
  module: {
    rules: [
      {
        test: /\.(css)$/i,
        type: "asset/resource",
        generator: {
          filename: "[name][ext]",
        },
      },
    ],
  },
};
