const express = require("express");
const dotenv = require("dotenv");
const authRouter = require("./routes/auth");
const connectDB = require("./config/db");

dotenv.config();

const app = express();
app.use(express.json());

app.use('/api/auth', authRouter);

// Connect Database
connectDB();

// Test Route
app.get("/", (req, res) => {
  res.send("🚀 Server running and MongoDB connected!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
