class Score {
    constructor() {
        this.score = 0;
        this.lives = 3;
        this.highScore = localStorage.getItem('pacmanHighScore') || 0;
        this.scoreElement = document.getElementById('score');
        this.highScoreElement = document.getElementById('highScore');
        this.livesElement = document.getElementById('lives');
        this.readyText = document.getElementById('readyText');
        this.updateDisplay();
    }

    addPoints(points) {
        this.score += points;
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('pacmanHighScore', this.highScore);
        }
        this.updateDisplay();
    }

    loseLife() {
        this.lives--;
        this.updateDisplay();
        if (this.lives > 0) {
            this.showReady();
        }
        return this.lives <= 0;
    }

    showReady() {
        this.readyText.style.display = 'block';
        setTimeout(() => {
            this.readyText.style.display = 'none';
        }, 2000);
    }

    updateDisplay() {
        this.scoreElement.textContent = String(this.score).padStart(5, '0');
        this.highScoreElement.textContent = String(this.highScore).padStart(5, '0');
        
        // Update lives display
        this.livesElement.innerHTML = '';
        for (let i = 0; i < this.lives; i++) {
            const life = document.createElement('div');
            life.className = 'life';
            this.livesElement.appendChild(life);
        }
    }

    reset() {
        this.score = 0;
        this.lives = 3;
        this.updateDisplay();
        this.showReady();
    }
}