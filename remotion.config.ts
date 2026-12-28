import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("png");
Config.setPixelFormat("yuv420p");
Config.setCrf(16);
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
Config.overrideRspackConfig((currentConfiguration) => {
  return {
    ...currentConfiguration,
    devtool: false,
    optimization: {
      ...currentConfiguration.optimization,
      minimize: true,
    },
  };
});
