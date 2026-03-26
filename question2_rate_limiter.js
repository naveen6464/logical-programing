/**
 * Question 2: API Rate Limiter
 *
 * Problem: Your API is getting too many requests from the same user and crashing.
 * Design a simple logic to block a user after 5 requests per minute.
 */

const express = require("express");
const app = express();

const requestLog = {}; // { [userIP]: [timestamp, ...] }

const LIMIT = 5;           // max requests
const WINDOW = 60 * 1000;  // 1 minute in milliseconds


function rateLimiter(req, res, next) {
  const user = req.ip; // use req.user.id if the user is authenticated
  const currentTime = Date.now();

  // Initialise log for first-time users
  if (!requestLog[user]) {
    requestLog[user] = [];
  }

  // Remove timestamps outside the current 1-minute window
  requestLog[user] = requestLog[user].filter(
    (timestamp) => currentTime - timestamp < WINDOW
  );

  // Block user if limit has been reached
  if (requestLog[user].length >= LIMIT) {
    return res.status(429).json({
      message: "Too many requests. Try again later.",
    });
  }

  // Record this request and proceed
  requestLog[user].push(currentTime);
  next();
}

// Apply rate-limiter globally
app.use(rateLimiter);

app.get("/", (req, res) => {
  res.send("API is working 🚀");
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
  console.log(`Rate limit: ${LIMIT} requests per ${WINDOW / 1000}s`);
});
