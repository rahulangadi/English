// SpellMate - Interactive Spelling Improvement Game
class SpellMate {
    constructor() {
        this.words = [];
        this.currentWordIndex = 0;
        this.score = 0;
        this.totalAttempts = 0;
        this.correctAttempts = 0;
        this.gameStarted = false;
        this.totalWordsInGame = 20;

        this.init();
    }

    async init() {
        await this.loadWords();
        this.setupEventListeners();
        this.loadFromStorage();
        this.startNewGame();
    }

    async loadWords() {
        try {
            // Try to load from server first, fallback to local file
            const response = await fetch('/words.json');
            if (response.ok) {
                this.words = await response.json();
            } else {
                // Fallback to local file reading (for file:// protocol)
                const fallbackResponse = await fetch('./words.json');
                this.words = await fallbackResponse.json();
            }
        } catch (error) {
            console.warn('Server not available, using embedded words:', error);
            // Embedded fallback words
            this.words = [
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
        }
    }

    setupEventListeners() {
        const checkBtn = document.getElementById('check-btn');
        const nextBtn = document.getElementById('next-btn');
        const listenBtn = document.getElementById('listen-btn');
        const replayBtn = document.getElementById('replay-btn');
        const userInput = document.getElementById('user-input');

        checkBtn.addEventListener('click', () => this.checkAnswer());
        nextBtn.addEventListener('click', () => this.nextWord());
        listenBtn.addEventListener('click', () => this.pronounceWord());
        replayBtn.addEventListener('click', () => this.pronounceWord());

        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.checkAnswer();
            }
        });

        // Add hover effects
        [checkBtn, nextBtn, listenBtn, replayBtn].forEach(btn => {
            btn.addEventListener('mouseenter', () => {
                btn.style.transform = 'translateY(-2px) scale(1.05)';
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    loadFromStorage() {
        const savedScore = localStorage.getItem('spellmate_score');
        const savedAttempts = localStorage.getItem('spellmate_attempts');
        const savedCorrect = localStorage.getItem('spellmate_correct');

        if (savedScore) this.score = parseInt(savedScore);
        if (savedAttempts) this.totalAttempts = parseInt(savedAttempts);
        if (savedCorrect) this.correctAttempts = parseInt(savedCorrect);

        this.updateScoreDisplay();
    }

    saveToStorage() {
        localStorage.setItem('spellmate_score', this.score.toString());
        localStorage.setItem('spellmate_attempts', this.totalAttempts.toString());
        localStorage.setItem('spellmate_correct', this.correctAttempts.toString());
    }

    startNewGame() {
        this.currentWordIndex = 0;
        this.gameStarted = true;
        this.loadRandomWord();
        this.updateProgress();
    }

    loadRandomWord() {
        if (this.words.length === 0) return;

        const randomIndex = Math.floor(Math.random() * this.words.length);
        this.currentWord = this.words[randomIndex];

        // Update display
        document.getElementById('wrong-word').textContent = this.currentWord.wrong;

        // Clear input and feedback
        document.getElementById('user-input').value = '';
        document.getElementById('feedback-section').innerHTML = '';
        document.getElementById('next-section').style.display = 'none';

        // Enable check button
        const checkBtn = document.getElementById('check-btn');
        checkBtn.disabled = false;

        // Auto-pronounce the word
        setTimeout(() => this.pronounceWord(), 500);

        // Add animation
        this.animateWordDisplay();
    }

    animateWordDisplay() {
        const wrongWord = document.getElementById('wrong-word');
        wrongWord.style.animation = 'none';
        setTimeout(() => {
            wrongWord.style.animation = 'wordSlide 0.5s ease-out';
        }, 10);
    }

    pronounceWord() {
        if (!this.currentWord) return;

        if ('speechSynthesis' in window) {
            // Cancel any ongoing speech
            speechSynthesis.cancel();

            const utterance = new SpeechSynthesisUtterance(this.currentWord.correct);
            utterance.rate = 0.8;
            utterance.pitch = 1;
            utterance.volume = 0.8;

            // Try to use a female voice if available
            const voices = speechSynthesis.getVoices();
            const femaleVoice = voices.find(voice =>
                voice.name.toLowerCase().includes('female') ||
                voice.name.toLowerCase().includes('woman') ||
                voice.name.toLowerCase().includes('samantha') ||
                voice.name.toLowerCase().includes('susan')
            );

            if (femaleVoice) {
                utterance.voice = femaleVoice;
            }

            speechSynthesis.speak(utterance);

            // Visual feedback
            const listenBtn = document.getElementById('listen-btn');
            const replayBtn = document.getElementById('replay-btn');
            [listenBtn, replayBtn].forEach(btn => {
                btn.style.background = 'linear-gradient(135deg, var(--pastel-green), var(--success-green))';
                setTimeout(() => {
                    btn.style.background = 'linear-gradient(135deg, var(--primary-blue), var(--light-blue))';
                }, 200);
            });
        } else {
            this.showFeedback('Speech synthesis not supported in this browser', 'warning');
        }
    }

    checkAnswer() {
        const userInput = document.getElementById('user-input');
        const userAnswer = userInput.value.trim().toLowerCase();
        const correctAnswer = this.currentWord.correct.toLowerCase();

        if (userAnswer === '') {
            userInput.focus();
            this.shakeInput();
            return;
        }

        this.totalAttempts++;
        const checkBtn = document.getElementById('check-btn');
        checkBtn.disabled = true;

        if (userAnswer === correctAnswer) {
            this.handleCorrectAnswer();
        } else {
            this.handleWrongAnswer();
        }

        this.saveToStorage();
        this.updateScoreDisplay();
    }

    handleCorrectAnswer() {
        this.score += 10;
        this.correctAttempts++;

        const feedback = `
            <div class="feedback-correct">
                ✅ Excellent! You spelled it correctly!<br>
                <strong>${this.currentWord.wrong}</strong> → <strong>${this.currentWord.correct}</strong>
            </div>
        `;

        document.getElementById('feedback-section').innerHTML = feedback;
        document.getElementById('next-section').style.display = 'flex';

        // Celebration animation
        this.celebrate();
    }

    handleWrongAnswer() {
        const feedback = `
            <div class="feedback-wrong">
                ❌ Not quite right. The correct spelling is:<br>
                <strong>${this.currentWord.wrong}</strong> → <strong>${this.currentWord.correct}</strong>
            </div>
        `;

        document.getElementById('feedback-section').innerHTML = feedback;
        document.getElementById('next-section').style.display = 'flex';

        // Pronounce correct answer
        setTimeout(() => this.pronounceWord(), 1000);
    }

    nextWord() {
        this.currentWordIndex++;

        if (this.currentWordIndex >= this.totalWordsInGame) {
            this.endGame();
        } else {
            this.loadRandomWord();
            this.updateProgress();
        }
    }

    updateProgress() {
        const currentNum = document.getElementById('current-word-num');
        const totalWords = document.getElementById('total-words');
        const progressFill = document.getElementById('progress-fill');

        currentNum.textContent = this.currentWordIndex + 1;
        totalWords.textContent = this.totalWordsInGame;

        const progress = ((this.currentWordIndex + 1) / this.totalWordsInGame) * 100;
        progressFill.style.width = progress + '%';
    }

    updateScoreDisplay() {
        document.getElementById('score').textContent = this.score;

        const accuracy = this.totalAttempts > 0 ?
            Math.round((this.correctAttempts / this.totalAttempts) * 100) : 0;
        document.getElementById('accuracy').textContent = accuracy + '%';
    }

    endGame() {
        const accuracy = this.totalAttempts > 0 ?
            Math.round((this.correctAttempts / this.totalAttempts) * 100) : 0;

        const finalMessage = `
            <div class="feedback-correct" style="text-align: center;">
                🎉 Congratulations! You've completed the practice session!<br><br>
                <strong>Final Score:</strong> ${this.score} points<br>
                <strong>Accuracy:</strong> ${accuracy}%<br>
                <strong>Words Attempted:</strong> ${this.totalAttempts}<br><br>
                ${accuracy >= 80 ? '🌟 Outstanding performance! Keep it up!' :
                  accuracy >= 60 ? '👍 Good job! Practice makes perfect!' :
                  '💪 Keep practicing! You\'re improving!'}
            </div>
            <div style="text-align: center; margin-top: 20px;">
                <button onclick="location.reload()" style="
                    background: linear-gradient(135deg, var(--primary-blue), var(--light-blue));
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 50px;
                    font-weight: 600;
                    cursor: pointer;
                    box-shadow: var(--shadow-light);
                    transition: var(--transition);
                ">Start New Session</button>
            </div>
        `;

        document.getElementById('feedback-section').innerHTML = finalMessage;
        document.getElementById('next-section').style.display = 'none';

        // Update progress to 100%
        document.getElementById('progress-fill').style.width = '100%';
    }

    shakeInput() {
        const userInput = document.getElementById('user-input');
        userInput.style.animation = 'shake 0.5s ease-out';
        setTimeout(() => {
            userInput.style.animation = 'none';
        }, 500);
    }

    celebrate() {
        // Add celebration animation to score badge
        const scoreBadge = document.querySelector('.score-badge');
        scoreBadge.style.animation = 'bounceIn 0.6s ease-out';

        // Reset animation after completion
        setTimeout(() => {
            scoreBadge.style.animation = 'none';
        }, 600);

        // Add floating points effect
        this.createFloatingPoints();
    }

    createFloatingPoints() {
        const container = document.querySelector('.container');
        const floatingDiv = document.createElement('div');

        floatingDiv.textContent = '+10';
        floatingDiv.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 2rem;
            font-weight: 700;
            color: var(--success-green);
            pointer-events: none;
            z-index: 1000;
            animation: floatUp 2s ease-out forwards;
        `;

        container.appendChild(floatingDiv);

        // Remove after animation
        setTimeout(() => {
            if (floatingDiv.parentNode) {
                floatingDiv.parentNode.removeChild(floatingDiv);
            }
        }, 2000);
    }

    showFeedback(message, type = 'info') {
        const feedbackSection = document.getElementById('feedback-section');
        feedbackSection.innerHTML = `<div class="feedback-${type}">${message}</div>`;

        // Auto-hide after 3 seconds
        setTimeout(() => {
            feedbackSection.innerHTML = '';
        }, 3000);
    }
}

// Add floating animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -150%) scale(1.5);
        }
    }
`;
document.head.appendChild(style);

// Initialize the game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SpellMate();
});

// Add service worker for offline functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => console.log('SW registered'))
            .catch(error => console.log('SW registration failed'));
    });
}
