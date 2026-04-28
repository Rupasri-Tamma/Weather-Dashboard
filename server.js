// =============================================
//  SkyWatch — server.js (Optional Node.js)
//  Run: node server.js  →  http://localhost:3000
// =============================================

const express = require('express');
const path    = require('path');
const app     = express();
const PORT    = process.env.PORT || 3000;

// Serve static files from the project root
app.use(express.static(path.join(__dirname)));

// Fallback: serve index.html for all routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n  ◎ SkyWatch running at → http://localhost:${PORT}\n`);
});
