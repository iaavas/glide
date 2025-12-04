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
        this.livesDisplay = document.getElementById('livesDisplay');
        this.modeDisplay = document.getElementById('modeDisplay');

        // Mode selection elements
        this.modeSelectionScreen = document.getElementById('modeSelectionScreen');
        this.easyModeBtn = document.getElementById('easyModeBtn');
        this.normalModeBtn = document.getElementById('normalModeBtn');
        this.difficultModeBtn = document.getElementById('difficultModeBtn');

        this.renderer = new Renderer(this.canvas);
        this.input = new InputHandler();
        this.player = new Player(0, 0);

        this.gameState = 'modeSelect'; // 'modeSelect', 'waiting', 'playing', 'paused', 'win', 'gameOver'
        this.gameMode = 'normal'; // 'easy', 'normal', 'difficult'
        this.lives = 3;
        this.maxLives = 3;
        this.score = 0;
        this.currentLevelIndex = 0;
        this.animationFrameId = null;

        this.bindEvents();
        this.showModeSelection();
    }

    getCurrentLevel() {
        return levels[this.currentLevelIndex];
    }

    showModeSelection() {
        this.modeSelectionScreen.classList.remove('hidden');
        this.canvas.classList.add('hidden');
        this.startButton.classList.add('hidden');
        this.pauseButton.classList.add('hidden');
    }

    hideModeSelection() {
        this.modeSelectionScreen.classList.add('hidden');
        this.canvas.classList.remove('hidden');
    }

    selectMode(mode) {
        this.gameMode = mode;
        this.hideModeSelection();

        if (mode === 'easy') {
            this.lives = Infinity;
            this.modeDisplay.textContent = 'EASY';
            this.livesDisplay.textContent = '∞';
        } else if (mode === 'normal') {
            this.lives = 3;
            this.modeDisplay.textContent = 'NORMAL';
            this.livesDisplay.textContent = this.lives;
        } else if (mode === 'difficult') {
            this.lives = 3;
            this.modeDisplay.textContent = 'DIFFICULT';
            this.livesDisplay.textContent = this.lives;
        }

        this.gameState = 'waiting';
        this.currentLevelIndex = 0;
        this.score = 0;
        this.loadLevel(0);
        this.renderer.draw(this.getCurrentLevel(), this.player);
        this.startButton.classList.remove('hidden');
        showMessage(this.messageBox, 'PRESS START!', 1500, '#FF4081');
    }

    bindEvents() {
        // Mode selection buttons
        this.easyModeBtn.addEventListener('click', () => this.selectMode('easy'));
        this.normalModeBtn.addEventListener('click', () => this.selectMode('normal'));
        this.difficultModeBtn.addEventListener('click', () => this.selectMode('difficult'));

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

    handleDeath(message) {
        showMessage(this.messageBox, message, 1500);

        if (this.gameMode === 'easy') {
            // Easy mode: restart same level, no life loss
            this.loadLevel(this.currentLevelIndex);
            this.score = Math.max(0, this.score - 5);
        } else {
            // Normal and Difficult: lose a life
            this.lives--;
            this.livesDisplay.textContent = this.lives;
            this.score = Math.max(0, this.score - 10);

            if (this.lives <= 0) {
                this.gameOver();
            } else {
                this.loadLevel(this.currentLevelIndex);
            }
        }
    }

    gameOver() {
        this.gameState = 'gameOver';
        cancelAnimationFrame(this.animationFrameId);
        showMessage(this.messageBox, 'GAME OVER!', 3000, '#D50000');

        // Reset after delay and show mode selection
        setTimeout(() => {
            this.showModeSelection();
            this.gameState = 'modeSelect';
            this.score = 0;
            this.scoreDisplay.textContent = 0;
        }, 3000);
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

    checkOrbsCollected() {
        const level = this.getCurrentLevel();
        return level.orbs.every(orb => orb.collected);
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
            this.handleDeath('FALLEN INTO VOID!');
        }

        // Hazard Check
        level.hazards.forEach(h => {
            const rect = { x: h[0], y: h[1], w: h[2], h: h[3] };
            if (aabb(this.player, rect)) {
                this.handleDeath('CRASH! ZAP!');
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
            // In Difficult mode, all orbs must be collected
            if (this.gameMode === 'difficult' && !this.checkOrbsCollected()) {
                showMessage(this.messageBox, 'COLLECT ALL ORBS!', 1000, '#FF9800');
            } else {
                showMessage(this.messageBox, 'DIMENSION SHIFT!', 2000, '#4CAF50');
                this.loadLevel(this.currentLevelIndex + 1);
            }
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
