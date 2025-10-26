// Import Express
const express = require('express');
const app = express();
const PORT = 3000; // Server port

// ----------------------
// Logger Middleware
// ----------------------
// This middleware runs for every request
// It logs the HTTP method, URL, and timestamp
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next(); // Important: move to next middleware or route
});

// ----------------------
// Auth Middleware
// ----------------------
// Protects routes by checking for Bearer token
function authMiddleware(req, res, next) {
    const authHeader = req.headers['authorization']; // Get Authorization header
    const token = authHeader && authHeader.split(' ')[1]; // Extract token after "Bearer"

    if (token === 'mysecrettoken') {
        next(); // Token is valid, allow access
    } else {
        res.status(401).json({ message: 'Unauthorized: Invalid or missing token' });
    }
}

// ----------------------
// Routes
// ----------------------

// Home route
app.get('/', (req, res) => {
    res.send('Welcome! Visit /public or /protected (with token).');
});

// Public route - accessible by anyone
app.get('/public', (req, res) => {
    res.send('This is a public route, accessible by anyone.');
});

// Protected route - only accessible with correct token
app.get('/protected', authMiddleware, (req, res) => {
    res.send('This is a protected route, only accessible with a valid token.');
});

// ----------------------
// Start Server
// ----------------------
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
