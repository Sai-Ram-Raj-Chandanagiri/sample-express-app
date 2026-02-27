const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health check endpoint — used by FORGE to validate the container
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Homepage
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>FORGE Test Module</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background: #0f172a;
          color: #e2e8f0;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .container {
          text-align: center;
          padding: 2rem;
        }
        h1 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        p { color: #94a3b8; margin-bottom: 0.5rem; }
        .badge {
          display: inline-block;
          background: #1e293b;
          border: 1px solid #334155;
          border-radius: 9999px;
          padding: 0.25rem 0.75rem;
          font-size: 0.875rem;
          color: #3b82f6;
          margin-top: 1rem;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>FORGE Test Module</h1>
        <p>This Express.js app was built and deployed by the FORGE pipeline.</p>
        <p>Health check: <a href="/health" style="color:#3b82f6">/health</a></p>
        <p>API endpoint: <a href="/api/data" style="color:#3b82f6">/api/data</a></p>
        <span class="badge">v1.0.0</span>
      </div>
    </body>
    </html>
  `);
});

// Sample API endpoint
app.get("/api/data", (req, res) => {
  res.json({
    modules: [
      { id: 1, name: "CRM Module", status: "active" },
      { id: 2, name: "Email Service", status: "active" },
      { id: 3, name: "Analytics Dashboard", status: "pending" },
    ],
    total: 3,
    generatedAt: new Date().toISOString(),
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`FORGE Test Module running on port ${PORT}`);
});
