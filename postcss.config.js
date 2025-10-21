// Ensure TailwindCSS runs in both dev and production builds
// Angular build will pick up this PostCSS config automatically.
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {}
  }
};
