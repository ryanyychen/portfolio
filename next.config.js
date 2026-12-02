const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

const nextConfig = {
  output: "export",
  // The custom domain serves the site from the root, including on GitHub Pages.
  basePath: "",
  images: {
    unoptimized: true,
  },
};

module.exports = (phase) => ({
  ...nextConfig,
  // Keep the dev server from overwriting production manifests during a build.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
});
