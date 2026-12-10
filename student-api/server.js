require("dotenv").config();
const express = require("express");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");

const connectDB = require("./config/db");

 
const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN })); // allow requests from the frontend
app.use(express.json());
 
connectDB(); // connect to MongoDB Atlas when the server starts
 

// Actual backend API routes for students (Step 10)
app.use("/api/students", studentRoutes);
 
// 404 handler: must come AFTER all the routes above
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.originalUrl} not found` });
});

// Global error handler: catches errors passed along with next(err)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

 
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
