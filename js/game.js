import { Player } from './player.js';
import { Renderer } from './renderer.js';
import { InputHandler } from './input.js';
import { levels } from './levels.js';
import { aabb, showMessage } from './utils.js';

export class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.levelDisplay = document.getElementById('levelDisplay');
        this.scoreDisplay = document.getElementById('scoreDisplay');
        this.gravityStatus = document.getElementById('gravityStatus');
        this.messageBox = document.getElementById('messageBox');
        this.startButton = document.getElementById('startButton');
        this.pauseButton = document.getElementById('pauseButton');
        this.resetButton = document.getElementById('resetButton');

        this.renderer = new Renderer(this.canvas);
        this.input = new InputHandler();
        this.player = new Player(0, 0);

        this.gameState = 'waiting'; // 'waiting', 'playing', 'paused', 'win'
        this.score = 0;
        this.currentLevelIndex = 0;
        this.animationFrameId = null;

        this.bindEvents();
        this.loadLevel(0);
        this.renderer.draw(this.getCurrentLevel(), this.player);
        showMessage(this.messageBox, 'PRESS START!', 1500, '#FF4081');
    }

    getCurrentLevel() {
        return levels[this.currentLevelIndex];
    }

    bindEvents() {
        this.startButton.addEventListener('click', () => {
            if (this.gameState !== 'playing') {
                this.gameState = 'playing';
                this.startButton.classList.add('hidden');
                this.pauseButton.classList.remove('hidden');
                this.gameLoop();
            }
        });

        this.pauseButton.addEventListener('click', () => {
            if (this.gameState === 'playing') {
                this.gameState = 'paused';
                cancelAnimationFrame(this.animationFrameId);
                this.pauseButton.textContent = 'RESUME';
            } else if (this.gameState === 'paused') {
                this.gameState = 'playing';
                this.pauseButton.textContent = 'PAUSE';
                this.gameLoop();
            }
        });

        this.resetButton.addEventListener('click', () => {
            this.loadLevel(this.currentLevelIndex);
            if (this.gameState === 'paused') {
                this.gameState = 'playing';
                this.pauseButton.textContent = 'PAUSE';
                this.gameLoop();
            }
        });

        window.addEventListener('keydown', (e) => {
            if (this.gameState === 'playing' && e.key === ' ') {
                e.preventDefault();
                const newDir = this.player.toggleGravity();
                this.gravityStatus.textContent = newDir === 1 ? 'NORMAL' : 'ANTI';
                this.gravityStatus.className = newDir === 1 ? 'text-yellow-400' : 'text-blue-400';
                showMessage(this.messageBox, 'WHOOSH!', 500, '#3F51B5');
            }
        });
    }

    loadLevel(index) {
        if (index >= levels.length) {
            this.gameState = 'win';
            showMessage(this.messageBox, 'MISSION ACCOMPLISHED!', 5000, '#4CAF50');
            this.pauseButton.classList.add('hidden');
            this.startButton.classList.remove('hidden');
            return;
        }
        this.currentLevelIndex = index;
        this.levelDisplay.textContent = this.currentLevelIndex + 1;

        const level = this.getCurrentLevel();
        this.player.reset(level.start[0], level.start[1]);
        this.gravityStatus.textContent = 'NORMAL';
        this.gravityStatus.className = 'text-yellow-400';

        // Reset orbs
        level.orbs.forEach(orb => orb.collected = false);
    }

    update() {
        if (this.gameState !== 'playing') return;

        const level = this.getCurrentLevel();
        this.player.update(this.input);

        // Collision Detection
        level.platforms.forEach(p => {
            const rect = { x: p[0], y: p[1], w: p[2], h: p[3] };
            if (aabb(this.player, rect)) {
                const prevX = this.player.x - this.player.vx;
                const prevY = this.player.y - this.player.vy;

                if (prevY + this.player.height <= rect.y || prevY >= rect.y + rect.h) {
                    if (this.player.vy > 0 && prevY + this.player.height <= rect.y) {
                        this.player.y = rect.y - this.player.height;
                        this.player.vy = 0;
                        this.player.onGround = true;
                    } else if (this.player.vy < 0 && prevY >= rect.y + rect.h) {
                        this.player.y = rect.y + rect.h;
                        this.player.vy = 0;
                        this.player.onCeiling = true;
                    }
                } else {
                    if (this.player.vx > 0) {
                        this.player.x = rect.x - this.player.width;
                        this.player.vx = 0;
                    } else if (this.player.vx < 0) {
                        this.player.x = rect.x + rect.w;
                        this.player.vx = 0;
                    }
                }
            }
        });

        // Boundary Check
        if (this.player.y > this.canvas.height + 100 || this.player.y < -100) {
            showMessage(this.messageBox, 'FALLEN INTO VOID!', 1500);
            this.loadLevel(this.currentLevelIndex);
            this.score = Math.max(0, this.score - 5);
        }

        // Hazard Check
        level.hazards.forEach(h => {
            const rect = { x: h[0], y: h[1], w: h[2], h: h[3] };
            if (aabb(this.player, rect)) {
                showMessage(this.messageBox, 'CRASH! ZAP!', 1500);
                this.loadLevel(this.currentLevelIndex);
                this.score = Math.max(0, this.score - 10);
            }
        });

        // Orb Collection
        level.orbs.forEach(orb => {
            if (!orb.collected) {
                const orbRect = { x: orb[0] - 10, y: orb[1] - 10, w: 20, h: 20 };
                if (aabb(this.player, orbRect)) {
                    orb.collected = true;
                    this.score += 10;
                    showMessage(this.messageBox, 'BLING!', 500, '#3F51B5');
                    this.scoreDisplay.textContent = this.score;
                }
            }
        });

        // Exit Check
        const exitRect = { x: level.exit[0] - 20, y: level.exit[1] - 20, w: 40, h: 40 };
        if (aabb(this.player, exitRect)) {
            showMessage(this.messageBox, 'DIMENSION SHIFT!', 2000, '#4CAF50');
            this.loadLevel(this.currentLevelIndex + 1);
        }

        this.scoreDisplay.textContent = this.score;
    }

    draw() {
        this.renderer.draw(this.getCurrentLevel(), this.player);
    }

    gameLoop() {
        this.update();
        this.draw();
        this.animationFrameId = requestAnimationFrame(() => this.gameLoop());
    }
}
