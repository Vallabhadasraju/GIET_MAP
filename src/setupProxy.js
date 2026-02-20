const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function (app) {
  app.use(
    "/osrm",
    createProxyMiddleware({
      target: "https://router.project-osrm.org",
      changeOrigin: true,
      pathRewrite: {
        "^/osrm": "/",
      },
    })
  );
};
