const express = require('express');
const app = express();
const aiRoutes = require('../src/routes/ai.routes');

// CORS middleware to allow frontend requests
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // Handle preflight requests
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }

    next();
});

app.use(express.json());

app.get('/', (req, res) => {
    res.send('server running');
})

app.use('/ai', aiRoutes);

module.exports = {
    app
}