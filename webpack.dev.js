import path from "node:path";
import { merge } from "webpack-merge";
import common from "./webpack.common.js";

const currentDirectory = import.meta.dirname;

export default merge(common, {
	mode: "development",
	devtool: "inline-source-map", // or "source-map"
	devServer: {
		static: {
			directory: path.resolve(currentDirectory, "dist"),
		},
		watchFiles: ["./src/template.html"], // template.html file should exist in the src folder, do not add script and link tags for JS anc CSS
		port: 3300, // Port number can be changed
		open: true, // Open the http://localhost:[port] page when server is started
		hot: true,
		compress: true,
		historyApiFallback: true,
	},
});
