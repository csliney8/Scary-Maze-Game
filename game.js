class Game {
  constructor() {
    this.currentLevel = 1;
    this.activeLevel  = null;

    this.levelIndicatorEl = document.querySelector('#level-indicator');
    this.statusEl         = document.querySelector('#status');
    this.mazeEl           = document.querySelector('#maze');
    this.startBtn         = document.querySelector('#start-btn');

    // Bind methods so 'this' stays the Game instance inside callbacks
    this.startGame      = this.startGame.bind(this);
    this.onLevelFail    = this.onLevelFail.bind(this);
    this.onLevelSuccess = this.onLevelSuccess.bind(this);

    this.startBtn.addEventListener('click', this.startGame);
  }

  startGame() {
    this.currentLevel = 1;
    this.startBtn.style.display = 'none';
    this.loadLevel(this.currentLevel);
  }

  loadLevel(num) {
    this.levelIndicatorEl.textContent = LEVEL_CONFIG[num].hint;
    this.statusEl.textContent = '';

    if (this.activeLevel) {
      this.activeLevel.deactivate();
    }

    // Pass the fail and success callbacks into the Level
    this.activeLevel = new Level(num, this.mazeEl, this.onLevelFail, this.onLevelSuccess);
    this.activeLevel.activate();
  }

  // Invoked via callback when the player touches the wall
  onLevelFail() {
    if (!this.activeLevel) return;
    this.activeLevel.deactivate();
    this.activeLevel = null;

    this.statusEl.textContent = 'Touched the wall - try again!';

    // Reload the same level after a short pause
    setTimeout(() => this.loadLevel(this.currentLevel), 700);
  }

  // Invoked via callback when the player reaches the goal
  onLevelSuccess() {
    if (!this.activeLevel) return;
    this.activeLevel.deactivate();
    this.activeLevel = null;

    if (this.currentLevel < 3) {
      this.currentLevel++;
      this.statusEl.textContent = 'Level cleared!';
      setTimeout(() => this.loadLevel(this.currentLevel), 900);
    } else {
      // All levels complete - trigger the jump scare
      triggerJumpScare();
    }
  }
}