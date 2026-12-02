import path from "node:path";
import HtmlWebpackPlugin from "html-webpack-plugin";

const currentDirectory = import.meta.dirname;

/* -- Alternate way of getting the path ----/
// Use this syntax if Node.js version is older than 20.11.0
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Along with this add following path entry in "output" property
// ALso, replace the "currentDirectory" variable with "__dirname"
*/

export default {
	entry: {
		app: "./src/index.js", // This entry file should be available with same name, or can be changes to match the actual entry file name
	},
	output: {
		path: path.resolve(currentDirectory, "dist"),
		filename: "[name][contenthash].js", // Use the contenthash or remove it if not required
		cssFilename: "styles[contenthash].css",
		clean: true,
		assetModuleFilename: "assets/[name][contenthash][ext]", // Folder path and file names for files build from 'src/assets' folder
	},
	module: {
		rules: [
			{
				test: /\.html$/i, // Detects and resolved the images linked in template.html file.
				use: ["html-loader"],
			},
			{
				test: /\.(png|svg|jpg|jpeg|gif|webp)$/i, // Imports the image files of given extensions
				type: "asset/resource",
			},
		],
	},
	plugins: [
		new HtmlWebpackPlugin({
			title: "webpack App", // Change it the name of your web app, title here will be inserted in html file in <title> tag if configured there with <%= htmlWebpackPlugin.options.title %>
			filename: "index.html", // The output file name, can be changed, if omitted the default is also index.html
			template: "src/template.html",
			// favicon: "src/assets/favicon.svg", // To use this property, uncomment and update the actual favicon file name
		}),
	],
};

/* For webpack older than 5.109, use css loader to build linked css files, add following rule in the rules array.
{
	test: /\.css$/i,
	use: ["style-loader", "css-loader"],
},
*/
