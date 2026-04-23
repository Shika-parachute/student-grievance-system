const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// middleware
app.use(express.json());
app.use(cors());

// ✅ MongoDB Connection (Render ENV use karega agar add kiya ho)
const MONGO_URI =
  process.env.MONGO_URI ||
  "mongodb://admin1:admin123@ac-pic6xai-shard-00-00.meanido.mongodb.net:27017,ac-pic6xai-shard-00-01.meanido.mongodb.net:27017,ac-pic6xai-shard-00-02.meanido.mongodb.net:27017/grievanceDB?ssl=true&replicaSet=atlas-12ri4z-shard-0&authSource=admin&retryWrites=true&w=majority";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Atlas Connected"))
  .catch((err) => console.error("❌ DB Connection Error:", err.message));

// ✅ Root route
app.get("/", (req, res) => {
  res.send("🚀 Server + MongoDB working");
});

// ✅ ROUTES IMPORT
const authRoutes = require("./routes/authRoutes");
const grievanceRoutes = require("./routes/grievanceRoutes");

// ✅ ROUTES USE
app.use("/api", authRoutes);
app.use("/api/grievances", grievanceRoutes);

// ✅ PORT FIX (IMPORTANT FOR RENDER)
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});