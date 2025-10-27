class Ghost {
    constructor(x, y, maze) {
        this.x = x;
        this.y = y;
        this.maze = maze;
        this.speed = 2;
        this.radius = 10;
        this.direction = Math.floor(Math.random() * 4); // Random initial direction
    }

    draw(ctx) {
        // Draw ghost body
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, Math.PI, 0, false);
        ctx.lineTo(this.x + this.radius, this.y + this.radius);
        
        // Create wavy bottom
        for (let i = 0; i < 3; i++) {
            const curve = this.radius / 1.5;
            ctx.quadraticCurveTo(
                this.x + this.radius - (this.radius / 3) * (i * 2 + 1),
                this.y + this.radius + curve,
                this.x + this.radius - (this.radius / 3) * (i * 2 + 2),
                this.y + this.radius
            );
        }
        
        ctx.lineTo(this.x - this.radius, this.y);
        ctx.fillStyle = 'red';
        ctx.fill();

        // Draw eyes
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.arc(this.x - 4, this.y - 2, 3, 0, Math.PI * 2);
        ctx.arc(this.x + 4, this.y - 2, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'blue';
        ctx.beginPath();
        ctx.arc(this.x - 4, this.y - 2, 1.5, 0, Math.PI * 2);
        ctx.arc(this.x + 4, this.y - 2, 1.5, 0, Math.PI * 2);
        ctx.fill();
    }

    move(pacmanX, pacmanY) {
        // Simple ghost AI - try to move towards Pacman
        let possibleDirections = [];
        
        // Check all four directions
        const directions = [
            { dx: this.speed, dy: 0 },    // Right
            { dx: 0, dy: this.speed },    // Down
            { dx: -this.speed, dy: 0 },   // Left
            { dx: 0, dy: -this.speed }    // Up
        ];

        // Find valid directions (no wall collisions)
        for (let i = 0; i < directions.length; i++) {
            if (!this.maze.checkCollision(
                this.x + directions[i].dx,
                this.y + directions[i].dy,
                this.radius
            )) {
                possibleDirections.push(i);
            }
        }

        // If at intersection or hitting wall, choose new direction
        if (possibleDirections.length > 0) {
            // Calculate distances to Pacman for each possible direction
            const distances = possibleDirections.map(dir => {
                const newX = this.x + directions[dir].dx;
                const newY = this.y + directions[dir].dy;
                return Math.sqrt(
                    Math.pow(newX - pacmanX, 2) + 
                    Math.pow(newY - pacmanY, 2)
                );
            });

            // Choose direction that gets closest to Pacman (with some randomness)
            if (Math.random() < 0.8) { // 80% chance to chase Pacman
                const minIndex = distances.indexOf(Math.min(...distances));
                this.direction = possibleDirections[minIndex];
            } else { // 20% chance to choose random direction
                this.direction = possibleDirections[
                    Math.floor(Math.random() * possibleDirections.length)
                ];
            }
        }

        // Move in chosen direction
        switch (this.direction) {
            case 0: this.x += this.speed; break; // Right
            case 1: this.y += this.speed; break; // Down
            case 2: this.x -= this.speed; break; // Left
            case 3: this.y -= this.speed; break; // Up
        }
    }

    checkCollision(pacmanX, pacmanY) {
        const distance = Math.sqrt(
            Math.pow(this.x - pacmanX, 2) + 
            Math.pow(this.y - pacmanY, 2)
        );
        return distance < this.radius + 10;
    }
}