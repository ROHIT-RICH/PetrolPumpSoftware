const { createProxyMiddleware } = require("http-proxy-middleware");

console.log("Auth Proxy initialized...");

const authProxy = createProxyMiddleware({
  target: "http://localhost:5001",
  changeOrigin: true,
  pathRewrite: {
    "^/auth": "/auth"
  }
});

module.exports = authProxy;