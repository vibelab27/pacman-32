class Pacman {
    constructor(x, y, maze) {
        this.x = x;
        this.y = y;
        this.maze = maze;
        this.direction = 0; // 0: right, 1: down, 2: left, 3: up
        this.speed = 3;
        this.radius = 10;
        this.mouthOpen = 0;
        this.mouthSpeed = 0.15;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.direction * 90) * Math.PI / 180);

        // Draw Pacman body
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, this.mouthOpen * Math.PI, (2 - this.mouthOpen) * Math.PI);
        ctx.lineTo(0, 0);
        ctx.fillStyle = 'yellow';
        ctx.fill();

        ctx.restore();

        // Animate mouth
        this.mouthOpen += this.mouthSpeed;
        if (this.mouthOpen > 0.5 || this.mouthOpen < 0) {
            this.mouthSpeed = -this.mouthSpeed;
        }
    }

    move(keys) {
        let newX = this.x;
        let newY = this.y;

        // Store previous direction
        let prevDirection = this.direction;

        // Update direction based on key press
        if (keys.ArrowRight) this.direction = 0;
        if (keys.ArrowDown) this.direction = 1;
        if (keys.ArrowLeft) this.direction = 2;
        if (keys.ArrowUp) this.direction = 3;

        // Move based on current direction
        switch (this.direction) {
            case 0: newX += this.speed; break; // Right
            case 1: newY += this.speed; break; // Down
            case 2: newX -= this.speed; break; // Left
            case 3: newY -= this.speed; break; // Up
        }

        // Check for collision with walls
        if (!this.maze.checkCollision(newX, newY, this.radius)) {
            this.x = newX;
            this.y = newY;
        } else {
            // If collision occurred, try to keep previous direction
            this.direction = prevDirection;
        }

        // Check for dot collision
        return this.maze.checkDotCollision(this.x, this.y, this.radius);
    }
}