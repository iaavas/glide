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

        // Physics Constants (pixels per second, not per frame)
        this.GRAVITY = 1200;           // Faster gravity
        this.MAX_FALL_SPEED = 600;     // Faster falling
        this.MOVE_SPEED = 320;         // Faster horizontal movement
        this.GRAVITY_FLIP_IMPULSE = 450; // Stronger jump impulse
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
        // Give a push when flipping gravity
        this.vy = -this.gravityDirection * this.GRAVITY_FLIP_IMPULSE;
        return this.gravityDirection;
    }

    update(input, deltaTime = 16.67) {
        // Convert deltaTime from ms to seconds
        const dt = deltaTime / 1000;

        // 1. Apply Gravity
        this.vy += this.GRAVITY * this.gravityDirection * dt;

        // Cap falling speed
        if (this.gravityDirection === 1) {
            this.vy = Math.min(this.vy, this.MAX_FALL_SPEED);
        } else {
            this.vy = Math.max(this.vy, -this.MAX_FALL_SPEED);
        }

        // 2. Horizontal Movement - CONSTANT SPEED
        const leftPressed = input.isDown('ArrowLeft') || input.isDown('a');
        const rightPressed = input.isDown('ArrowRight') || input.isDown('d');

        if (leftPressed && !rightPressed) {
            this.vx = -this.MOVE_SPEED;
        } else if (rightPressed && !leftPressed) {
            this.vx = this.MOVE_SPEED;
        } else {
            this.vx = 0;
        }

        // 3. Update Position (multiply by dt for frame-rate independence)
        this.x += this.vx * dt;
        this.y += this.vy * dt;

        // Reset flags for next frame collision check
        this.onGround = false;
        this.onCeiling = false;
    }
}
