import type { Plugin } from "esbuild";
import { readFile } from "node:fs/promises";

export default function injectCss(): Plugin {
    return {
        name: "inject-css",
        setup(build) {
            build.onResolve({ filter: /\.css$/ }, async (args) => {
                if(args.pluginData === "skip-resolve") return;

                const resolved = await build.resolve(args.path, {
                    kind: "import-statement",
                    resolveDir: args.resolveDir,
                    pluginData: "skip-resolve"
                });

                return { path: resolved.path, namespace: "inject-css-ns" };
            });

            build.onLoad({ filter: /.*/, namespace: "inject-css-ns" }, async (args) => {
                const css = await readFile(args.path, "utf-8");
                const contents = `api.UI.addStyles(\`${css}\`);`;

                return {
                    contents,
                    loader: "js"
                };
            });
        }
    }
}