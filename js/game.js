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
        this.livesDisplay = document.getElementById('livesDisplay');
        this.modeDisplay = document.getElementById('modeDisplay');

        // Mode selection elements
        this.modeSelectionScreen = document.getElementById('modeSelectionScreen');
        this.modeButtons = document.getElementById('modeButtons');
        this.easyModeBtn = document.getElementById('easyModeBtn');
        this.normalModeBtn = document.getElementById('normalModeBtn');
        this.difficultModeBtn = document.getElementById('difficultModeBtn');

        // Level selection elements
        this.levelSelectionWrapper = document.getElementById('levelSelectionWrapper');
        this.levelGrid = document.getElementById('levelGrid');
        this.selectedModeTitle = document.getElementById('selectedModeTitle');
        this.backToModesBtn = document.getElementById('backToModesBtn');

        this.renderer = new Renderer(this.canvas);
        this.input = new InputHandler();
        this.player = new Player(0, 0);

        this.gameState = 'modeSelect'; // 'modeSelect', 'levelSelect', 'waiting', 'playing', 'win', 'gameOver'
        this.gameMode = 'normal'; // 'easy', 'normal', 'difficult'
        this.lives = 3;
        this.maxLives = 3;
        this.score = 0;
        this.currentLevelIndex = 0;
        this.animationFrameId = null;

        // Spawn protection
        this.spawnProtection = false;
        this.spawnProtectionTimer = 0;
        this.SPAWN_PROTECTION_DURATION = 1000; // 1 second in ms
        this.spawnShieldElement = null;

        // Progress storage
        this.progressKey = 'gravishift_progress';
        this.loadProgress();

        this.bindEvents();
        this.showModeSelection();
    }

    // Session storage methods
    loadProgress() {
        const saved = sessionStorage.getItem(this.progressKey);
        if (saved) {
            this.progress = JSON.parse(saved);
        } else {
            this.progress = {
                easy: { highestLevel: 0 },
                normal: { highestLevel: 0 },
                difficult: { highestLevel: 0 }
            };
        }
    }

    saveProgress() {
        sessionStorage.setItem(this.progressKey, JSON.stringify(this.progress));
    }

    unlockLevel(mode, levelIndex) {
        if (levelIndex > this.progress[mode].highestLevel) {
            this.progress[mode].highestLevel = levelIndex;
            this.saveProgress();
        }
    }

    getCurrentLevel() {
        return levels[this.currentLevelIndex];
    }

    showModeSelection() {
        this.modeSelectionScreen.classList.remove('hidden');
        this.modeButtons.classList.remove('hidden');
        this.levelSelectionWrapper.classList.add('hidden');
        this.canvas.classList.add('hidden');
        this.startButton.classList.add('hidden');
    }

    hideModeSelection() {
        this.modeSelectionScreen.classList.add('hidden');
        this.canvas.classList.remove('hidden');
    }

    showLevelSelection(mode) {
        this.gameMode = mode;
        this.modeButtons.classList.add('hidden');
        this.levelSelectionWrapper.classList.remove('hidden');

        // Update title based on mode
        const modeNames = { easy: 'EASY', normal: 'NORMAL', difficult: 'DIFFICULT' };
        this.selectedModeTitle.textContent = `${modeNames[mode]} - SELECT LEVEL`;

        // Generate level buttons
        this.generateLevelGrid();
    }

    generateLevelGrid() {
        this.levelGrid.innerHTML = '';
        const highestUnlocked = this.progress[this.gameMode].highestLevel;

        for (let i = 0; i < levels.length; i++) {
            const btn = document.createElement('button');
            btn.className = 'level-btn';
            btn.dataset.level = i;

            if (i <= highestUnlocked) {
                btn.classList.add('unlocked');
                btn.textContent = i + 1;
                btn.addEventListener('click', () => this.startFromLevel(i));
            } else {
                btn.classList.add('locked');
            }

            this.levelGrid.appendChild(btn);
        }
    }

    startFromLevel(levelIndex) {
        this.hideModeSelection();

        if (this.gameMode === 'easy') {
            this.lives = Infinity;
            this.modeDisplay.textContent = 'EASY';
            this.livesDisplay.textContent = '∞';
        } else if (this.gameMode === 'normal') {
            this.lives = 3;
            this.modeDisplay.textContent = 'NORMAL';
            this.livesDisplay.textContent = this.lives;
        } else if (this.gameMode === 'difficult') {
            this.lives = 3;
            this.modeDisplay.textContent = 'DIFFICULT';
            this.livesDisplay.textContent = this.lives;
        }

        this.gameState = 'waiting';
        this.currentLevelIndex = levelIndex;
        this.score = 0;
        this.loadLevel(levelIndex);
        this.renderer.draw(this.getCurrentLevel(), this.player, this.spawnProtection);
        this.startButton.classList.remove('hidden');
        showMessage(this.messageBox, 'PRESS START!', 1500, '#FF4081');
    }

    selectMode(mode) {
        this.showLevelSelection(mode);
    }

    bindEvents() {
        // Mode selection buttons - now show level selection
        this.easyModeBtn.addEventListener('click', () => this.selectMode('easy'));
        this.normalModeBtn.addEventListener('click', () => this.selectMode('normal'));
        this.difficultModeBtn.addEventListener('click', () => this.selectMode('difficult'));

        // Back to modes button
        this.backToModesBtn.addEventListener('click', () => {
            this.levelSelectionWrapper.classList.add('hidden');
            this.modeButtons.classList.remove('hidden');
        });

        this.startButton.addEventListener('click', () => {
            if (this.gameState !== 'playing') {
                this.gameState = 'playing';
                this.startButton.classList.add('hidden');
                this.activateSpawnProtection();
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

    activateSpawnProtection() {
        this.spawnProtection = true;
        this.spawnProtectionTimer = this.SPAWN_PROTECTION_DURATION;

        // Create shield indicator
        this.createShieldIndicator();
    }

    createShieldIndicator() {
        // Remove existing if any
        this.removeShieldIndicator();

        this.spawnShieldElement = document.createElement('div');
        this.spawnShieldElement.className = 'spawn-shield';
        this.spawnShieldElement.innerHTML = `
            <span class="shield-icon">🛡️</span>
            <span>SHIELD:</span>
            <span class="shield-timer">3</span>
        `;
        document.querySelector('.game-container').appendChild(this.spawnShieldElement);
    }

    removeShieldIndicator() {
        if (this.spawnShieldElement) {
            this.spawnShieldElement.remove();
            this.spawnShieldElement = null;
        }
    }

    updateSpawnProtection(deltaTime) {
        if (this.spawnProtection) {
            this.spawnProtectionTimer -= deltaTime;

            // Update shield timer display
            if (this.spawnShieldElement) {
                const seconds = Math.ceil(this.spawnProtectionTimer / 1000);
                this.spawnShieldElement.querySelector('.shield-timer').textContent = seconds;
            }

            if (this.spawnProtectionTimer <= 0) {
                this.spawnProtection = false;
                this.removeShieldIndicator();
                showMessage(this.messageBox, 'SHIELD DOWN!', 500, '#FF9800');
            }
        }
    }

    handleDeath(message) {
        // If spawn protection is active, ignore death
        if (this.spawnProtection) {
            return;
        }

        showMessage(this.messageBox, message, 1500);

        if (this.gameMode === 'easy') {
            // Easy mode: restart same level, no life loss
            this.loadLevel(this.currentLevelIndex);
            this.activateSpawnProtection();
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
                this.activateSpawnProtection();
            }
        }
    }

    gameOver() {
        this.gameState = 'gameOver';
        cancelAnimationFrame(this.animationFrameId);
        this.removeShieldIndicator();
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
            this.removeShieldIndicator();
            showMessage(this.messageBox, 'MISSION ACCOMPLISHED!', 5000, '#4CAF50');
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

    update(deltaTime) {
        if (this.gameState !== 'playing') return;

        // Update spawn protection
        this.updateSpawnProtection(deltaTime);

        const level = this.getCurrentLevel();
        this.player.update(this.input, deltaTime);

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

        // Hazard Check (skip if spawn protection active)
        if (!this.spawnProtection) {
            level.hazards.forEach(h => {
                const rect = { x: h[0], y: h[1], w: h[2], h: h[3] };
                if (aabb(this.player, rect)) {
                    this.handleDeath('CRASH! ZAP!');
                }
            });
        }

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
                // Unlock next level
                this.unlockLevel(this.gameMode, this.currentLevelIndex + 1);

                showMessage(this.messageBox, 'DIMENSION SHIFT!', 2000, '#4CAF50');
                this.removeShieldIndicator();
                this.loadLevel(this.currentLevelIndex + 1);

                // Activate spawn protection for new level
                if (this.gameState === 'playing') {
                    this.activateSpawnProtection();
                }
            }
        }

        this.scoreDisplay.textContent = this.score;
    }

    draw() {
        this.renderer.draw(this.getCurrentLevel(), this.player, this.spawnProtection);
    }

    gameLoop() {
        const now = performance.now();
        if (!this.lastTime) this.lastTime = now;
        const deltaTime = now - this.lastTime;
        this.lastTime = now;

        // Fixed timestep - always run at consistent speed
        // Cap deltaTime to prevent spiral of death on slow frames
        const cappedDelta = Math.min(deltaTime, 32); // Max ~30 FPS worth of time

        this.update(cappedDelta);
        this.draw();
        this.animationFrameId = requestAnimationFrame(() => this.gameLoop());
    }
}
