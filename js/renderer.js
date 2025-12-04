export class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = this.canvas.parentElement.clientWidth;
        this.canvas.height = Math.min(600, window.innerHeight - 200);
    }

    draw(level, player, spawnProtection = false) {
        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // 1. Draw Platforms (Walls)
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 4;
        ctx.fillStyle = '#ccc';
        level.platforms.forEach(p => {
            ctx.fillRect(p[0], p[1], p[2], p[3]);
            ctx.strokeRect(p[0], p[1], p[2], p[3]);
        });

        // 2. Draw Hazards (Spikes)
        ctx.fillStyle = '#D50000';
        ctx.strokeStyle = '#333';
        level.hazards.forEach(h => {
            const [x, y, w, hg] = h;
            ctx.beginPath();
            // Simple triangle pattern for spikes
            for (let i = 0; i < w / 20; i++) {
                ctx.moveTo(x + i * 20, y + hg);
                ctx.lineTo(x + i * 20 + 10, y);
                ctx.lineTo(x + i * 20 + 20, y + hg);
                ctx.fill();
                ctx.stroke();
            }
        });

        // 3. Draw Collectibles (Orbs)
        level.orbs.forEach(orb => {
            if (!orb.collected) {
                ctx.beginPath();
                ctx.arc(orb[0], orb[1], 10, 0, Math.PI * 2);
                ctx.fillStyle = '#FFEB3B';
                ctx.strokeStyle = '#333';
                ctx.lineWidth = 3;
                ctx.fill();
                ctx.stroke();
                // Inner star effect
                ctx.fillStyle = 'white';
                ctx.fillRect(orb[0] - 2, orb[1] - 8, 4, 16);
                ctx.fillRect(orb[0] - 8, orb[1] - 2, 16, 4);
            }
        });

        // 4. Draw Exit Portal
        const exitX = level.exit[0];
        const exitY = level.exit[1];
        ctx.beginPath();
        ctx.arc(exitX, exitY, 20, 0, Math.PI * 2);
        ctx.fillStyle = '#673AB7'; // Purple portal
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 4;
        ctx.shadowColor = '#673AB7';
        ctx.shadowBlur = 15;
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0; // Reset shadow

        // 5. Draw Spawn Protection Shield (if active)
        if (spawnProtection) {
            const centerX = player.x + player.width / 2;
            const centerY = player.y + player.height / 2;
            const shieldRadius = Math.max(player.width, player.height) + 10;

            // Outer glow
            ctx.beginPath();
            ctx.arc(centerX, centerY, shieldRadius + 5, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(33, 150, 243, 0.2)';
            ctx.fill();

            // Shield circle
            ctx.beginPath();
            ctx.arc(centerX, centerY, shieldRadius, 0, Math.PI * 2);
            ctx.strokeStyle = '#2196F3';
            ctx.lineWidth = 3;
            ctx.shadowColor = '#2196F3';
            ctx.shadowBlur = 15;
            ctx.stroke();
            ctx.shadowBlur = 0;
        }

        // 6. Draw Player
        ctx.fillStyle = spawnProtection ? '#64B5F6' : '#4CAF50'; // Blue when shielded, green otherwise
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 4;
        ctx.fillRect(player.x, player.y, player.width, player.height);
        ctx.strokeRect(player.x, player.y, player.width, player.height);

        // Add simple facial feature for character
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.arc(player.x + player.width / 2, player.y + player.height / 3, 3, 0, Math.PI * 2);
        ctx.fill();

        // Draw arrow indicator for gravity
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        const center = { x: player.x + player.width / 2, y: player.y + player.height / 2 };
        const arrowLength = 15;
        const arrowY = center.y + (player.gravityDirection * (player.height / 2 + 5));
        ctx.moveTo(center.x, center.y);
        ctx.lineTo(center.x, arrowY);
        ctx.lineTo(center.x - 5, arrowY - player.gravityDirection * 5);
        ctx.moveTo(center.x, arrowY);
        ctx.lineTo(center.x + 5, arrowY - player.gravityDirection * 5);
        ctx.stroke();
    }
}
