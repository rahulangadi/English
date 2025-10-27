# 🧠 SpellMate - English Spelling Improvement Website

A modern, interactive web application designed to help users improve their English spelling skills through engaging practice sessions with pronunciation support.

![SpellMate](https://img.shields.io/badge/SpellMate-v1.0.0-blue?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge)
![Express](https://img.shields.io/badge/Express.js-4.18+-lightgrey?style=for-the-badge)

## ✨ Features

### 🎯 Core Functionality
- **Interactive Spelling Practice**: Random misspelled words with immediate feedback
- **Pronunciation Support**: Text-to-speech using the Web Speech API
- **Score System**: Points-based scoring with accuracy tracking
- **Progress Tracking**: Visual progress bar and word counter
- **Responsive Design**: Works perfectly on desktop and mobile devices

### 🎨 Modern UI/UX
- **Glass-morphism Design**: Beautiful floating cards with backdrop blur effects
- **Gradient Backgrounds**: Dynamic blue-to-white gradient with floating animations
- **Smooth Animations**: CSS transitions and keyframe animations
- **Professional Typography**: Inter font family for modern readability
- **Motivational Elements**: Encouraging quotes and feedback messages

### 🚀 Advanced Features
- **Local Storage**: Persistent score tracking across sessions
- **Offline Support**: Works without internet connection
- **Keyboard Navigation**: Enter key support for quick answering
- **Visual Feedback**: Color-coded correct/incorrect responses
- **Celebration Effects**: Floating points and success animations

## 🏁 Quick Start

### Option 1: Simple File Mode (No Server Required)
1. Open `index.html` directly in your browser
2. Or use a local server: `python -m http.server 8000` and visit `http://localhost:8000`

### Option 2: Node.js Server Mode (Recommended)
```bash
# Navigate to project directory
cd spellmate

# Install dependencies
npm install

# Start the server
npm start

# Visit http://localhost:3001
```

## 📁 Project Structure

```
spellmate/
│
├── index.html          # Main HTML file with modern UI
├── style.css           # Professional CSS with animations
├── script.js           # Interactive JavaScript functionality
├── server.js           # Express.js backend server
├── words.json          # Spelling word database
├── package.json        # Node.js dependencies
└── README.md          # This file
```

## 🧩 Technical Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Styling**: CSS Grid, Flexbox, CSS Custom Properties
- **Animations**: CSS Keyframes, Transform, Transition
- **Audio**: Web Speech API (SpeechSynthesis)
- **Storage**: LocalStorage API
- **Fonts**: Google Fonts (Inter)

## 🎮 How to Play

1. **Start**: Open the application in your browser
2. **Listen**: Click the 🔊 button to hear the correct pronunciation
3. **Type**: Enter the correct spelling in the input field
4. **Check**: Click "✅ Check Answer" or press Enter
5. **Learn**: Read the feedback and learn from mistakes
6. **Continue**: Click "Next Word →" to continue practicing
7. **Track**: Monitor your score and accuracy throughout the session

## 📊 Word Database

The application includes 20 carefully selected commonly misspelled English words:

- receive (recieve)
- definitely (definately)
- separate (seperate)
- environment (enviroment)
- accommodate (acommodate)
- And 15 more challenging words!

## 🔧 API Endpoints

When running with the Node.js server:

- `GET /` - Main application page
- `GET /api/random-word` - Get a random word for practice
- `GET /api/words` - Get all available words
- `POST /api/words` - Add a new word (for expansion)
- `GET /api/health` - Server health check

## 🎨 Customization

### Adding New Words
Edit `words.json` or use the API:
```json
[
  { "wrong": "your_misspelled_word", "correct": "correct_spelling" }
]
```

### Styling
Modify `style.css` to customize:
- Colors (CSS custom properties in `:root`)
- Animations (keyframe definitions)
- Layout (flexbox and grid settings)
- Typography (font families and sizes)

## 🌟 Future Enhancements

- [ ] User accounts and progress history
- [ ] Difficulty levels (Easy, Medium, Hard)
- [ ] Daily challenges and streaks
- [ ] Leaderboards and achievements
- [ ] Dictionary integration for definitions
- [ ] Voice recognition input
- [ ] Multi-language support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with ❤️ for English learners everywhere
- Inspired by the need for interactive language learning tools
- Thanks to the web platform for providing powerful APIs

## 📞 Support

If you encounter any issues or have suggestions:

1. Check the browser console for error messages
2. Ensure all files are in the same directory
3. Try refreshing the page or clearing browser cache
4. For server issues, check if port 3001 is available

---

**Happy Learning! 🎓**

*Remember: Practice makes perfect. Every mistake is a step towards mastery!*
