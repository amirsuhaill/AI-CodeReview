const aiService = require('../services/ai.service')

module.exports.getResponse = async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: 'prompt required' });
        }

        const response = await aiService(prompt);

        res.send(response);
    } catch (error) {
        console.error('Error in getResponse:', error);
        res.status(500).json({ error: error.message });
    }
}