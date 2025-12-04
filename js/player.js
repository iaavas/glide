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

        // Constants
        this.GRAVITY_NORMAL = 0.8;
        this.MAX_VELOCITY = 10;
        this.MOVE_SPEED = 5;
        this.FRICTION = 0.8;
        this.AIR_CONTROL = 0.5;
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
        // Small impulse push away from the surface when shifting gravity
        if (this.onGround || this.onCeiling) {
            this.vy = -this.gravityDirection * 6;
        }
        return this.gravityDirection;
    }

    update(input) {
        // 1. Apply Gravity
        this.vy += this.GRAVITY_NORMAL * this.gravityDirection;
        this.vy = Math.max(-this.MAX_VELOCITY, Math.min(this.MAX_VELOCITY, this.vy));

        // 2. Horizontal Movement
        let horizontalAcceleration = 0;
        if (input.isDown('ArrowLeft') || input.isDown('a')) {
            horizontalAcceleration = -this.MOVE_SPEED;
        } else if (input.isDown('ArrowRight') || input.isDown('d')) {
            horizontalAcceleration = this.MOVE_SPEED;
        }

        if (this.onGround || this.onCeiling) {
            this.vx = horizontalAcceleration || this.vx * this.FRICTION;
        } else {
            this.vx += horizontalAcceleration * this.AIR_CONTROL;
        }

        this.vx = Math.max(-this.MOVE_SPEED, Math.min(this.MOVE_SPEED, this.vx));

        // 3. Update Position
        this.x += this.vx;
        this.y += this.vy;

        // Reset flags for next frame collision check
        this.onGround = false;
        this.onCeiling = false;
    }
}
