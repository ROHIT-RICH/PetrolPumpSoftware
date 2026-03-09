const express = require("express");
const cors = require("cors");

const authProxy = require("./routes/authRoutes");

const app = express();

console.log("Starting API Gateway...");

app.use(cors());

/* Debug */
app.use((req,res,next)=>{
  console.log("➡️ Gateway:", req.method, req.url);
  next();
});

/* Proxy */
app.use("/auth", authProxy);

app.listen(5000, () => {
  console.log("🚀 API Gateway running on port 5000");
});