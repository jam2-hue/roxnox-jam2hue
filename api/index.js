const express = require('express');
const app = express();
app.use(express.json());

// 1. Root route to test if your server is alive in your browser
app.get('/', (req, res) => {
    res.send("Your 2020 Roblox revival server is officially active!");
});

// 2. CRITICAL: This route permanently bypasses the "Update Required" pop-up screen
app.get('/mobileapi/check-version', (req, res) => {
    res.json({
        "success": true,
        "UpgradeAction": "None", 
        "MinimumVersion": "2.458.415256",
        "CurrentVersion": "2.458.415256"
    });
});

// 3. Simple placeholder signup route for testing account creation later
app.post('/v1/signup', (req, res) => {
    res.json({
        "userId": 12345,
        "username": req.body.username || "Player"
    });
});

// Start listening for connections
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running perfectly on port ${PORT}`));
