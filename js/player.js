export class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = 0;
        this.vy = 0;
        this.width = 20;
        this.height = 20;
        this.onGround = false;
        this.onCeiling = false;
        this.gravityDirection = 1; // 1 = Normal (down), -1 = Anti (up)

        // Physics Constants - Fixed speeds, no acceleration
        this.GRAVITY = 1.0;           // Strong gravity for challenge
        this.MAX_FALL_SPEED = 8;      // Faster falling
        this.MOVE_SPEED = 4;          // Faster movement
        this.GRAVITY_FLIP_IMPULSE = 6; // Stronger jump impulse when flipping
    }

    reset(x, y) {
        this.x = x;
        this.y = y;
        this.vx = 0;
        this.vy = 0;
        this.onGround = false;
        this.onCeiling = false;
        this.gravityDirection = 1;
    }

    toggleGravity() {
        this.gravityDirection *= -1;
        // Give a small push when flipping gravity
        this.vy = -this.gravityDirection * this.GRAVITY_FLIP_IMPULSE;
        return this.gravityDirection;
    }

    update(input) {
        // 1. Apply Gravity (constant rate)
        this.vy += this.GRAVITY * this.gravityDirection;

        // Cap falling speed
        if (this.gravityDirection === 1) {
            this.vy = Math.min(this.vy, this.MAX_FALL_SPEED);
        } else {
            this.vy = Math.max(this.vy, -this.MAX_FALL_SPEED);
        }

        // 2. Horizontal Movement - CONSTANT SPEED, no acceleration
        const leftPressed = input.isDown('ArrowLeft') || input.isDown('a');
        const rightPressed = input.isDown('ArrowRight') || input.isDown('d');

        if (leftPressed && !rightPressed) {
            this.vx = -this.MOVE_SPEED;
        } else if (rightPressed && !leftPressed) {
            this.vx = this.MOVE_SPEED;
        } else {
            // Stop immediately when no keys pressed
            this.vx = 0;
        }

        // 3. Update Position
        this.x += this.vx;
        this.y += this.vy;

        // Reset flags for next frame collision check
        this.onGround = false;
        this.onCeiling = false;
    }
}
