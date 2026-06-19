const express = require('express');
const app = express();
app.use(express.json());

// 1. Root route to test if your server is alive
app.get('/', (req, res) => {
    res.send("Your 2020 Roblox server is officially online via Vercel!");
});

// 2. This route bypasses the "Update Required" pop-up screen
app.get('/mobileapi/check-version', (req, res) => {
    res.json({
        "success": true,
        "UpgradeAction": "None", 
        "MinimumVersion": "2.457.414557",
        "CurrentVersion": "2.457.414557"
    });
});

// 3. Simple dummy account setup for login testing
app.post('/v1/signup', (req, res) => {
    res.json({
        "userId": 12345,
        "username": req.body.username || "Player"
    });
});

// Export the app for Vercel compatibility
module.exports = app;
