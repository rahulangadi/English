// SpellMate Backend Server
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// In-memory word storage with fallback
let words = [
    { "wrong": "recieve", "correct": "receive" },
    { "wrong": "definately", "correct": "definitely" },
    { "wrong": "seperate", "correct": "separate" },
    { "wrong": "enviroment", "correct": "environment" },
    { "wrong": "acommodate", "correct": "accommodate" },
    { "wrong": "occured", "correct": "occurred" },
    { "wrong": "begining", "correct": "beginning" },
    { "wrong": "reccommend", "correct": "recommend" },
    { "wrong": "neccessary", "correct": "necessary" },
    { "wrong": "existance", "correct": "existence" },
    { "wrong": "maintainance", "correct": "maintenance" },
    { "wrong": "priviledge", "correct": "privilege" },
    { "wrong": "liason", "correct": "liaison" },
    { "wrong": "occurence", "correct": "occurrence" },
    { "wrong": "embarass", "correct": "embarrass" },
    { "wrong": "succesful", "correct": "successful" },
    { "wrong": "buisness", "correct": "business" },
    { "wrong": "independant", "correct": "independent" },
    { "wrong": "rythm", "correct": "rhythm" },
    { "wrong": "fourty", "correct": "forty" }
];

// Load words from JSON file if available
try {
    if (fs.existsSync('words.json')) {
        const wordsData = fs.readFileSync('words.json', 'utf8');
        words = JSON.parse(wordsData);
        console.log(`✅ Loaded ${words.length} words from words.json`);
    }
} catch (error) {
    console.warn('⚠️ Could not load words.json, using default words:', error.message);
}

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Get random word
app.get('/api/random-word', (req, res) => {
    try {
        if (words.length === 0) {
            return res.status(404).json({ error: 'No words available' });
        }

        const randomIndex = Math.floor(Math.random() * words.length);
        const selectedWord = words[randomIndex];

        res.json({
            wrong: selectedWord.wrong,
            correct: selectedWord.correct,
            id: randomIndex
        });
    } catch (error) {
        console.error('Error getting random word:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get all words (for admin/debugging)
app.get('/api/words', (req, res) => {
    res.json(words);
});

// Add new word (for future expansion)
app.post('/api/words', (req, res) => {
    try {
        const { wrong, correct } = req.body;

        if (!wrong || !correct) {
            return res.status(400).json({ error: 'Both wrong and correct spellings are required' });
        }

        const newWord = {
            wrong: wrong.trim().toLowerCase(),
            correct: correct.trim().toLowerCase()
        };

        words.push(newWord);

        // Save to file
        fs.writeFileSync('words.json', JSON.stringify(words, null, 2));

        res.status(201).json({
            message: 'Word added successfully',
            word: newWord
        });
    } catch (error) {
        console.error('Error adding word:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        wordsCount: words.length,
        uptime: process.uptime()
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 SpellMate server running at http://localhost:${PORT}`);
    console.log(`📚 Loaded ${words.length} words for practice`);
    console.log(`💡 Visit http://localhost:${PORT} to start learning!`);
    console.log(`🔗 API endpoints available at http://localhost:${PORT}/api/`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('🛑 SIGTERM received, shutting down gracefully');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('🛑 SIGINT received, shutting down gracefully');
    process.exit(0);
});

module.exports = app;
