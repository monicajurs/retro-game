class SuperKiroWorld {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        
        // Game state
        this.gameState = 'loading'; // loading, playing, gameOver, levelComplete
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        
        // Physics constants
        this.gravity = 0.5;
        this.friction = 0.8;
        
        // Camera
        this.camera = { x: 0, y: 0 };
        
        // Load Kiro logo
        this.kiroLogo = new Image();
        this.kiroLogo.onload = () => {
            this.gameState = 'playing';
        };
        this.kiroLogo.onerror = () => {
            console.log('Could not load Kiro logo, using placeholder');
            this.gameState = 'playing';
        };
        this.kiroLogo.src = 'kiro-logo.svg';
        
        // Initialize sound system
        this.initSounds();
        
        // Initialize game objects
        this.initPlayer();
        this.initLevel();
        
        // Input handling
        this.keys = {};
        this.setupInput();
        
        // Start game loop
        this.gameLoop();
    }
    
    initPlayer() {
        this.player = {
            x: 100,
            y: 200,
            width: 32,
            height: 32,
            velocityX: 0,
            velocityY: 0,
            speed: 5,
            jumpPower: 12,
            onGround: false,
            color: '#790ECB'
        };
    }
    
    initLevel() {
        this.loadLevel(this.level);
    }
    
    loadLevel(levelNumber) {
        const levels = {
            1: {
                platforms: [
                    // Ground platforms
                    {x: 0, y: 350, width: 200, height: 50},
                    {x: 250, y: 350, width: 150, height: 50},
                    {x: 450, y: 350, width: 200, height: 50},
                    {x: 700, y: 350, width: 150, height: 50},
                    {x: 900, y: 350, width: 200, height: 50},
                    
                    // Floating platforms
                    {x: 300, y: 280, width: 100, height: 20},
                    {x: 500, y: 250, width: 100, height: 20},
                    {x: 150, y: 200, width: 80, height: 20},
                    {x: 650, y: 200, width: 120, height: 20},
                    {x: 800, y: 150, width: 100, height: 20},
                    
                    // Higher platforms
                    {x: 400, y: 120, width: 80, height: 20},
                    {x: 600, y: 80, width: 100, height: 20},
                    
                    // Goal platform
                    {x: 1000, y: 100, width: 100, height: 20}
                ],
                collectibles: [
                    {x: 320, y: 250, width: 16, height: 16, collected: false},
                    {x: 520, y: 220, width: 16, height: 16, collected: false},
                    {x: 170, y: 170, width: 16, height: 16, collected: false},
                    {x: 670, y: 170, width: 16, height: 16, collected: false},
                    {x: 820, y: 120, width: 16, height: 16, collected: false},
                    {x: 420, y: 90, width: 16, height: 16, collected: false},
                    {x: 620, y: 50, width: 16, height: 16, collected: false},
                    {x: 1050, y: 70, width: 16, height: 16, collected: false}
                ],
                width: 1200
            },
            2: {
                platforms: [
                    // Level 2 - More challenging layout
                    {x: 0, y: 350, width: 150, height: 50},
                    {x: 200, y: 300, width: 100, height: 20},
                    {x: 350, y: 250, width: 80, height: 20},
                    {x: 480, y: 200, width: 100, height: 20},
                    {x: 630, y: 150, width: 80, height: 20},
                    {x: 750, y: 200, width: 100, height: 20},
                    {x: 900, y: 250, width: 80, height: 20},
                    {x: 1020, y: 300, width: 100, height: 20},
                    {x: 1170, y: 350, width: 150, height: 50},
                    
                    // Floating challenge platforms
                    {x: 100, y: 180, width: 60, height: 15},
                    {x: 300, y: 120, width: 60, height: 15},
                    {x: 500, y: 80, width: 60, height: 15},
                    {x: 700, y: 100, width: 60, height: 15},
                    {x: 850, y: 120, width: 60, height: 15},
                    
                    // Goal platform
                    {x: 1250, y: 100, width: 100, height: 20}
                ],
                collectibles: [
                    {x: 220, y: 270, width: 16, height: 16, collected: false},
                    {x: 370, y: 220, width: 16, height: 16, collected: false},
                    {x: 500, y: 170, width: 16, height: 16, collected: false},
                    {x: 650, y: 120, width: 16, height: 16, collected: false},
                    {x: 770, y: 170, width: 16, height: 16, collected: false},
                    {x: 920, y: 220, width: 16, height: 16, collected: false},
                    {x: 120, y: 150, width: 16, height: 16, collected: false},
                    {x: 320, y: 90, width: 16, height: 16, collected: false},
                    {x: 520, y: 50, width: 16, height: 16, collected: false},
                    {x: 720, y: 70, width: 16, height: 16, collected: false},
                    {x: 1290, y: 70, width: 16, height: 16, collected: false}
                ],
                width: 1400
            },
            3: {
                platforms: [
                    // Level 3 - Expert level
                    {x: 0, y: 350, width: 120, height: 50},
                    {x: 180, y: 280, width: 60, height: 15},
                    {x: 300, y: 220, width: 60, height: 15},
                    {x: 420, y: 160, width: 60, height: 15},
                    {x: 540, y: 100, width: 60, height: 15},
                    {x: 660, y: 160, width: 60, height: 15},
                    {x: 780, y: 220, width: 60, height: 15},
                    {x: 900, y: 280, width: 60, height: 15},
                    {x: 1020, y: 340, width: 120, height: 50},
                    
                    // Precision jumps
                    {x: 1200, y: 300, width: 40, height: 15},
                    {x: 1300, y: 250, width: 40, height: 15},
                    {x: 1400, y: 200, width: 40, height: 15},
                    {x: 1500, y: 150, width: 40, height: 15},
                    
                    // Goal platform
                    {x: 1580, y: 80, width: 100, height: 20}
                ],
                collectibles: [
                    {x: 200, y: 250, width: 16, height: 16, collected: false},
                    {x: 320, y: 190, width: 16, height: 16, collected: false},
                    {x: 440, y: 130, width: 16, height: 16, collected: false},
                    {x: 560, y: 70, width: 16, height: 16, collected: false},
                    {x: 680, y: 130, width: 16, height: 16, collected: false},
                    {x: 800, y: 190, width: 16, height: 16, collected: false},
                    {x: 920, y: 250, width: 16, height: 16, collected: false},
                    {x: 1220, y: 270, width: 16, height: 16, collected: false},
                    {x: 1320, y: 220, width: 16, height: 16, collected: false},
                    {x: 1420, y: 170, width: 16, height: 16, collected: false},
                    {x: 1520, y: 120, width: 16, height: 16, collected: false},
                    {x: 1620, y: 50, width: 16, height: 16, collected: false}
                ],
                width: 1750
            }
        };
        
        const currentLevel = levels[levelNumber] || levels[1];
        this.platforms = currentLevel.platforms;
        this.collectibles = currentLevel.collectibles;
        this.levelWidth = currentLevel.width;
        this.levelHeight = this.height;
    }
    

    
    initSounds() {
        // Initialize Web Audio Context
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.soundEnabled = true;
        } catch (e) {
            console.log('Web Audio not supported');
            this.soundEnabled = false;
        }
    }
    
    playSound(type) {
        if (!this.soundEnabled || !this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        const now = this.audioContext.currentTime;
        
        switch(type) {
            case 'jump':
                // Upward swoosh sound
                oscillator.frequency.setValueAtTime(200, now);
                oscillator.frequency.exponentialRampToValueAtTime(400, now + 0.1);
                oscillator.frequency.exponentialRampToValueAtTime(300, now + 0.2);
                gainNode.gain.setValueAtTime(0.3, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
                oscillator.start(now);
                oscillator.stop(now + 0.2);
                break;
                
            case 'collect':
                // Bright coin sound
                oscillator.frequency.setValueAtTime(523, now); // C5
                oscillator.frequency.setValueAtTime(659, now + 0.05); // E5
                oscillator.frequency.setValueAtTime(784, now + 0.1); // G5
                gainNode.gain.setValueAtTime(0.2, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
                oscillator.start(now);
                oscillator.stop(now + 0.15);
                break;
                
            case 'land':
                // Thud sound
                oscillator.frequency.setValueAtTime(100, now);
                oscillator.frequency.exponentialRampToValueAtTime(50, now + 0.1);
                gainNode.gain.setValueAtTime(0.2, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
                oscillator.start(now);
                oscillator.stop(now + 0.1);
                break;
                
            case 'levelComplete':
                // Victory fanfare
                const frequencies = [523, 659, 784, 1047]; // C5, E5, G5, C6
                frequencies.forEach((freq, i) => {
                    const osc = this.audioContext.createOscillator();
                    const gain = this.audioContext.createGain();
                    osc.connect(gain);
                    gain.connect(this.audioContext.destination);
                    
                    osc.frequency.setValueAtTime(freq, now + i * 0.1);
                    gain.gain.setValueAtTime(0.15, now + i * 0.1);
                    gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.3);
                    osc.start(now + i * 0.1);
                    osc.stop(now + i * 0.1 + 0.3);
                });
                break;
                
            case 'gameOver':
                // Sad descending sound
                oscillator.frequency.setValueAtTime(400, now);
                oscillator.frequency.exponentialRampToValueAtTime(200, now + 0.5);
                oscillator.frequency.exponentialRampToValueAtTime(100, now + 1.0);
                gainNode.gain.setValueAtTime(0.2, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 1.0);
                oscillator.start(now);
                oscillator.stop(now + 1.0);
                break;
        }
    }
    
    setupInput() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
            
            // Restart game
            if (e.code === 'Space' && this.gameState !== 'playing') {
                this.restart();
            }
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });
        
        // Enable audio context on first user interaction
        document.addEventListener('click', () => {
            if (this.audioContext && this.audioContext.state === 'suspended') {
                this.audioContext.resume();
            }
        }, { once: true });
    }
    
    update() {
        if (this.gameState !== 'playing') return;
        
        this.updatePlayer();
        this.updateCamera();
        this.checkCollisions();
        this.checkCollectibles();
        this.checkLevelComplete();
        this.updateUI();
    }
    
    updatePlayer() {
        // Horizontal movement
        if (this.keys['ArrowLeft'] || this.keys['KeyA']) {
            this.player.velocityX = -this.player.speed;
        } else if (this.keys['ArrowRight'] || this.keys['KeyD']) {
            this.player.velocityX = this.player.speed;
        } else {
            // Apply friction
            this.player.velocityX *= this.friction;
        }
        
        // Jumping
        if ((this.keys['ArrowUp'] || this.keys['KeyW']) && this.player.onGround) {
            this.player.velocityY = -this.player.jumpPower;
            this.player.onGround = false;
            this.playSound('jump');
        }
        
        // Apply gravity
        this.player.velocityY += this.gravity;
        
        // Update position
        this.player.x += this.player.velocityX;
        this.player.y += this.player.velocityY;
        
        // Keep player in level bounds
        if (this.player.x < 0) {
            this.player.x = 0;
            this.player.velocityX = 0;
        }
        if (this.player.x + this.player.width > this.levelWidth) {
            this.player.x = this.levelWidth - this.player.width;
            this.player.velocityX = 0;
        }
        
        // Check if player fell off the level
        if (this.player.y > this.height + 100) {
            this.loseLife();
        }
    }
    
    updateCamera() {
        // Smooth camera following
        const targetX = this.player.x - this.width / 2;
        const targetY = this.player.y - this.height / 2;
        
        this.camera.x += (targetX - this.camera.x) * 0.1;
        this.camera.y += (targetY - this.camera.y) * 0.05;
        
        // Keep camera in bounds
        this.camera.x = Math.max(0, Math.min(this.camera.x, this.levelWidth - this.width));
        this.camera.y = Math.max(-100, Math.min(this.camera.y, 0));
    }
    
    checkCollisions() {
        this.player.onGround = false;
        
        for (let platform of this.platforms) {
            if (this.isColliding(this.player, platform)) {
                // Determine collision direction
                const overlapX = Math.min(
                    this.player.x + this.player.width - platform.x,
                    platform.x + platform.width - this.player.x
                );
                const overlapY = Math.min(
                    this.player.y + this.player.height - platform.y,
                    platform.y + platform.height - this.player.y
                );
                
                if (overlapX < overlapY) {
                    // Horizontal collision
                    if (this.player.x < platform.x) {
                        this.player.x = platform.x - this.player.width;
                    } else {
                        this.player.x = platform.x + platform.width;
                    }
                    this.player.velocityX = 0;
                } else {
                    // Vertical collision
                    if (this.player.y < platform.y) {
                        // Landing on top of platform
                        this.player.y = platform.y - this.player.height;
                        if (this.player.velocityY > 5) { // Only play sound for significant landings
                            this.playSound('land');
                        }
                        this.player.velocityY = 0;
                        this.player.onGround = true;
                    } else {
                        // Hitting platform from below
                        this.player.y = platform.y + platform.height;
                        this.player.velocityY = 0;
                    }
                }
            }
        }
    }
    
    checkCollectibles() {
        for (let collectible of this.collectibles) {
            if (!collectible.collected && this.isColliding(this.player, collectible)) {
                collectible.collected = true;
                this.score += 100;
                this.playSound('collect');
            }
        }
    }
    
    checkLevelComplete() {
        // Check if player reached the goal (last platform)
        const goalPlatform = this.platforms[this.platforms.length - 1];
        if (this.player.x + this.player.width >= goalPlatform.x + goalPlatform.width) {
            this.playSound('levelComplete');
            this.nextLevel();
        }
    }
    
    nextLevel() {
        this.level++;
        if (this.level > 3) {
            // Game completed!
            this.gameState = 'gameComplete';
        } else {
            // Load next level
            this.loadLevel(this.level);
            this.resetPlayerPosition();
            this.camera.x = 0;
            this.camera.y = 0;
        }
    }
    
    resetPlayerPosition() {
        this.player.x = 100;
        this.player.y = 200;
        this.player.velocityX = 0;
        this.player.velocityY = 0;
    }
    
    isColliding(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }
    
    loseLife() {
        this.lives--;
        if (this.lives <= 0) {
            this.gameState = 'gameOver';
            this.playSound('gameOver');
        } else {
            // Reset player position
            this.player.x = 100;
            this.player.y = 200;
            this.player.velocityX = 0;
            this.player.velocityY = 0;
        }
    }
    
    restart() {
        this.gameState = 'playing';
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.initPlayer();
        this.loadLevel(this.level);
        this.camera.x = 0;
        this.camera.y = 0;
    }
    
    render() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        // Save context for camera transform
        this.ctx.save();
        this.ctx.translate(-this.camera.x, -this.camera.y);
        
        // Draw platforms
        this.ctx.fillStyle = '#8B4513';
        for (let platform of this.platforms) {
            this.ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
            
            // Add platform border
            this.ctx.strokeStyle = '#654321';
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(platform.x, platform.y, platform.width, platform.height);
        }
        
        // Draw collectibles
        for (let collectible of this.collectibles) {
            if (!collectible.collected) {
                this.ctx.fillStyle = '#FFD700';
                this.ctx.beginPath();
                this.ctx.arc(
                    collectible.x + collectible.width / 2,
                    collectible.y + collectible.height / 2,
                    collectible.width / 2,
                    0,
                    Math.PI * 2
                );
                this.ctx.fill();
                
                // Add sparkle effect
                this.ctx.fillStyle = '#FFF';
                this.ctx.fillRect(
                    collectible.x + collectible.width / 2 - 1,
                    collectible.y + collectible.height / 2 - 1,
                    2, 2
                );
            }
        }
        
        // Draw player (Kiro character)
        if (this.kiroLogo.complete && this.kiroLogo.naturalWidth > 0) {
            // Draw Kiro logo as character sprite
            this.ctx.drawImage(
                this.kiroLogo, 
                this.player.x, 
                this.player.y, 
                this.player.width, 
                this.player.height
            );
        } else {
            // Fallback to placeholder if logo doesn't load
            this.ctx.fillStyle = this.player.color;
            this.ctx.fillRect(this.player.x, this.player.y, this.player.width, this.player.height);
            
            // Add simple character details
            this.ctx.fillStyle = '#FFF';
            // Eyes
            this.ctx.fillRect(this.player.x + 8, this.player.y + 8, 4, 4);
            this.ctx.fillRect(this.player.x + 20, this.player.y + 8, 4, 4);
            // Smile
            this.ctx.beginPath();
            this.ctx.arc(this.player.x + 16, this.player.y + 20, 6, 0, Math.PI);
            this.ctx.strokeStyle = '#FFF';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
        }
        
        // Restore context
        this.ctx.restore();
        
        // Draw game state messages
        if (this.gameState === 'loading') {
            this.drawMessage('LOADING...', 'Preparing Super Kiro World');
        } else if (this.gameState === 'gameOver') {
            this.drawMessage('GAME OVER', 'Press SPACE to restart');
        } else if (this.gameState === 'gameComplete') {
            this.drawMessage('CONGRATULATIONS!', 'You completed all levels! Press SPACE to restart');
        }
    }
    
    drawMessage(title, subtitle) {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        this.ctx.fillStyle = '#790ECB';
        this.ctx.font = 'bold 48px Courier New';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(title, this.width / 2, this.height / 2 - 20);
        
        this.ctx.fillStyle = '#FFF';
        this.ctx.font = '24px Courier New';
        this.ctx.fillText(subtitle, this.width / 2, this.height / 2 + 20);
        
        this.ctx.textAlign = 'left';
    }
    
    updateUI() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('lives').textContent = this.lives;
        document.getElementById('level').textContent = this.level;
    }
    
    gameLoop() {
        this.update();
        this.render();
        requestAnimationFrame(() => this.gameLoop());
    }
}

// Start the game when page loads
window.addEventListener('load', () => {
    new SuperKiroWorld();
});