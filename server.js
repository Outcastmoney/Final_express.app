const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

// Your News API key
const NEWS_API_KEY = "05a9592a2a9845d7a740d37c1088952b";

// Middleware
app.use(cors({
  origin: ['https://final-react-app-mocha.vercel.app', 'http://localhost:5173'],
  credentials: true
}));
app.use(express.json());

// News API endpoint
app.get("/api/news", async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ error: "Query parameter is required" });
    }

    const response = await axios.get("https://newsapi.org/v2/everything", {
      params: {
        q: q,
        apiKey: NEWS_API_KEY,
        language: "en",
        sortBy: "publishedAt",
        pageSize: 100,
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error("Error fetching news:", error.message);
    res.status(500).json({
      error: "Failed to fetch news",
      message: error.response?.data?.message || error.message,
    });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "News Explorer API is running" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
