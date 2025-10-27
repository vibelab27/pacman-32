class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.maze = new Maze(this.canvas);
        
        // Position Pacman in the lower part of the maze
        this.pacman = new Pacman(
            9 * this.maze.tileSize + this.maze.tileSize / 2,
            15 * this.maze.tileSize + this.maze.tileSize / 2,
            this.maze
        );
        
        // Position ghost in the center box
        this.ghost = new Ghost(
            9 * this.maze.tileSize + this.maze.tileSize / 2,
            9 * this.maze.tileSize + this.maze.tileSize / 2,
            this.maze
        );
        this.score = new Score();
        this.keys = {};
        this.gameOver = false;
        this.won = false;

        // Event listeners
        window.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
        });
        window.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });

        // Start game loop
        this.gameLoop();
    }

    update() {
        if (this.gameOver || this.won) return;

        // Move Pacman and check for dots
        if (this.pacman.move(this.keys)) {
            this.score.addPoints(10);
        }

        // Move ghost
        this.ghost.move(this.pacman.x, this.pacman.y);

        // Check for collision with ghost
        if (this.ghost.checkCollision(this.pacman.x, this.pacman.y)) {
            this.gameOver = this.score.loseLife();
            if (!this.gameOver) {
                // Reset positions
                this.pacman = new Pacman(30, 30, this.maze);
                this.ghost = new Ghost(
                    this.canvas.width - 50,
                    this.canvas.height - 50,
                    this.maze
                );
            }
        }

        // Check win condition
        if (this.maze.allDotsEaten()) {
            this.won = true;
        }
    }

    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw game elements
        this.maze.draw();
        this.pacman.draw(this.ctx);
        this.ghost.draw(this.ctx);

        // Draw game over or win message
        if (this.gameOver || this.won) {
            this.ctx.fillStyle = 'white';
            this.ctx.font = '48px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(
                this.won ? 'You Win!' : 'Game Over',
                this.canvas.width / 2,
                this.canvas.height / 2
            );
        }
    }

    gameLoop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
}

// Start the game when the page loads
window.onload = () => {
    new Game();
};