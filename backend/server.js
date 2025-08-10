// server.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Example API endpoint
app.post("/api/decompose", (req, res) => {
    const { goal } = req.body;
    if (!goal) {
        return res.status(400).json({ error: "Goal is required" });
    }
    // Dummy task decomposition
    const tasks = [
        `Understand the goal: ${goal}`,
        "Break into smaller steps",
        "Execute each step in order"
    ];
    res.json({ tasks });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});
