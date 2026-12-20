const path = require("node:path");

module.exports = function redocHydration() {
  return {
    name: "wppconnect-redoc-hydration",
    configureWebpack(config, isServer, { currentBundler }) {
      const bundler = currentBundler.instance || require("webpack");
      if (isServer) {
        return {
          mergeStrategy: { plugins: "replace" },
          plugins: (config.plugins ?? []).map((plugin) => {
            if (
              !(plugin instanceof bundler.DefinePlugin) ||
              plugin.definitions["process.env"] !== "{}" ||
              !Object.hasOwn(plugin.definitions, "process.env.DEBUG")
            ) {
              return plugin;
            }
            // Redoc's browser shims can turn debug's SSR environment writes
            // into invalid assignment targets. Node provides its own environment.
            const definitions = { ...plugin.definitions };
            delete definitions["process.env"];
            delete definitions["process.env.DEBUG"];
            return new bundler.DefinePlugin(definitions);
          }),
        };
      }
      return {
        plugins: [
          new bundler.NormalModuleReplacementPlugin(
            /[\\/]theme[\\/]Redoc[\\/]Styles(?:\.[jt]sx?)?$/,
            path.resolve(__dirname, "../src/components/RedocStyles.tsx"),
          ),
        ],
      };
    },
  };
};
