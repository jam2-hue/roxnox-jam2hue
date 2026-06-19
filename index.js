const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Your 2020 Roblox server is online!");
});

app.get('/mobileapi/check-version', (req, res) => {
    res.json({
        "success": true,
        "UpgradeAction": "None", 
        "MinimumVersion": "2.457.414557",
        "CurrentVersion": "2.457.414557"
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running`));
