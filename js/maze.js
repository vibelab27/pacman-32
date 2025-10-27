class Maze {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.tileSize = 20;
        this.dots = [];
        this.walls = [];
        this.initializeMaze();
    }

    initializeMaze() {
        // Classic Pac-Man maze layout (1 for wall, 0 for path)
        this.layout = [
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],
            [1,0,1,1,0,1,1,1,0,1,0,1,1,1,0,1,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,1,0,1,0,1,1,1,1,1,0,1,0,1,1,0,1],
            [1,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1],
            [1,1,1,1,0,1,1,1,0,1,0,1,1,1,0,1,1,1,1],
            [1,1,1,1,0,1,0,0,0,0,0,0,0,1,0,1,1,1,1],
            [1,1,1,1,0,1,0,1,1,0,1,1,0,1,0,1,1,1,1],
            [0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0],
            [1,1,1,1,0,1,0,1,1,1,1,1,0,1,0,1,1,1,1],
            [1,1,1,1,0,1,0,0,0,0,0,0,0,1,0,1,1,1,1],
            [1,1,1,1,0,1,0,1,1,1,1,1,0,1,0,1,1,1,1],
            [1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],
            [1,0,1,1,0,1,1,1,0,1,0,1,1,1,0,1,1,0,1],
            [1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1],
            [1,1,0,1,0,1,0,1,1,1,1,1,0,1,0,1,0,1,1],
            [1,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1],
            [1,0,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
        ];

        // Set canvas size based on maze dimensions
        this.canvas.width = this.layout[0].length * this.tileSize;
        this.canvas.height = this.layout.length * this.tileSize;

        // Initialize dots and walls
        for (let row = 0; row < this.layout.length; row++) {
            for (let col = 0; col < this.layout[0].length; col++) {
                if (this.layout[row][col] === 0) {
                    this.dots.push({
                        x: col * this.tileSize + this.tileSize / 2,
                        y: row * this.tileSize + this.tileSize / 2,
                        eaten: false
                    });
                } else if (this.layout[row][col] === 1) {
                    this.walls.push({
                        x: col * this.tileSize,
                        y: row * this.tileSize,
                        width: this.tileSize,
                        height: this.tileSize
                    });
                }
            }
        }
    }

    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw walls
        this.ctx.fillStyle = '#00f';
        this.walls.forEach(wall => {
            this.ctx.fillRect(wall.x, wall.y, wall.width, wall.height);
        });

        // Draw dots
        this.ctx.fillStyle = '#fff';
        this.dots.forEach(dot => {
            if (!dot.eaten) {
                this.ctx.beginPath();
                this.ctx.arc(dot.x, dot.y, 2, 0, Math.PI * 2);
                this.ctx.fill();
            }
        });
    }

    checkCollision(x, y, radius) {
        // Check wall collisions
        for (let wall of this.walls) {
            if (x + radius > wall.x &&
                x - radius < wall.x + wall.width &&
                y + radius > wall.y &&
                y - radius < wall.y + wall.height) {
                return true;
            }
        }
        return false;
    }

    checkDotCollision(x, y, radius) {
        for (let dot of this.dots) {
            if (!dot.eaten) {
                const distance = Math.sqrt(
                    Math.pow(x - dot.x, 2) + Math.pow(y - dot.y, 2)
                );
                if (distance < radius + 2) {
                    dot.eaten = true;
                    return true;
                }
            }
        }
        return false;
    }

    allDotsEaten() {
        return this.dots.every(dot => dot.eaten);
    }
}