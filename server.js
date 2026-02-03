const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Serve JSON files with proper content-type
app.use(express.json());

// Routes for JSON token files
app.get('/api/colors', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'Color Premitives.json'));
});

app.get('/api/layout', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'Layout Primitives.json'));
});

// Main route - serve the dashboard
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Catch-all route for SPA
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server (for local development)
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

// Export for Vercel
module.exports = app;
