const path = require("node:path");

module.exports = {
  entry: "./src/app.jsx",
  output: {
    path: path.resolve(__dirname, "public"),
    filename: "bundle.js",
  },
  module: {
    rules: [
      {
        test: /\.jsx$/,
        exclude: /node_modules/,
        loader: "babel-loader",
        options: {
          presets: [["@babel/preset-react", { runtime: "automatic" }]],
        },
      },
    ],
  },
  devServer: {
    host: "localhost",
    port: 8081,
    open: true,
    static: { directory: __dirname },
    devMiddleware: { publicPath: "/public/" },
  },
};
