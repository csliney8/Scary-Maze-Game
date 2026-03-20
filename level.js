// Level configurations - (x, y, width, height) in pixels
const LEVEL_CONFIG = {
  1: {
    hint: 'Level 1 of 3 - Stay on the path.',
    segments: [
      { x: 0, y: 170, w: 500, h: 60 }
    ],
    start: { x: 0,   y: 170, w: 20, h: 60 },
    goal:  { x: 462, y: 170, w: 38, h: 60 }
  },
  2: {
    hint: 'Level 2 of 3 - Watch the corners.',
    segments: [
      { x: 0,   y: 80,  w: 230, h: 28 },
      { x: 202, y: 80,  w: 28,  h: 230 },
      { x: 202, y: 282, w: 298, h: 28 }
    ],
    start: { x: 0,   y: 80,  w: 20, h: 28 },
    goal:  { x: 462, y: 282, w: 38, h: 28 }
  },
  3: {
    hint: 'Level 3 of 3 - Do not lose focus.',
    segments: [
      { x: 0,   y: 25,  w: 180, h: 14 },
      { x: 166, y: 25,  w: 14,  h: 195 },
      { x: 166, y: 206, w: 200, h: 14 },
      { x: 352, y: 100, w: 14,  h: 120 },
      { x: 352, y: 86,  w: 148, h: 14 }
    ],
    start: { x: 0,   y: 25, w: 20, h: 14 },
    goal:  { x: 462, y: 86, w: 38, h: 14 }
  }
};

class Level {
  // onFail and onSuccess are callbacks passed in from Game
  constructor(levelNum, mazeEl, onFail, onSuccess) {
    this.levelNum = levelNum;
    this.mazeEl   = mazeEl;
    this.onFail   = onFail;
    this.onSuccess = onSuccess;
    this.active   = false;

    // Bind so 'this' stays the Level instance inside the listener
    this.checkTouch = this.checkTouch.bind(this);

    this.buildLevel();
  }

  buildLevel() {
    this.mazeEl.innerHTML = '';
    const config = LEVEL_CONFIG[this.levelNum];

    config.segments.forEach(seg => {
      const div = document.createElement('div');
      div.className = 'path-segment';
      div.style.cssText = `left:${seg.x}px; top:${seg.y}px; width:${seg.w}px; height:${seg.h}px;`;
      this.mazeEl.appendChild(div);
    });

    const startDiv = document.createElement('div');
    startDiv.className = 'start-marker';
    const s = config.start;
    startDiv.style.cssText = `left:${s.x}px; top:${s.y}px; width:${s.w}px; height:${s.h}px;`;
    this.mazeEl.appendChild(startDiv);

    const goalDiv = document.createElement('div');
    goalDiv.className = 'goal';
    const g = config.goal;
    goalDiv.style.cssText = `left:${g.x}px; top:${g.y}px; width:${g.w}px; height:${g.h}px;`;
    this.mazeEl.appendChild(goalDiv);
  }

  // Short grace period before detection begins so the cursor can be positioned
  activate() {
    this.timer = setTimeout(() => {
      this.active = true;
      this.mazeEl.addEventListener('mouseover', this.checkTouch);
    }, 350);
  }

  deactivate() {
    clearTimeout(this.timer);
    this.active = false;
    this.mazeEl.removeEventListener('mouseover', this.checkTouch);
  }

  checkTouch(event) {
    if (!this.active) return;

    // Mouse is directly on the gray wall - trigger fail callback
    if (event.target === this.mazeEl) {
      this.onFail();
    }

    // Mouse reached the red goal - trigger success callback
    if (event.target.classList.contains('goal')) {
      this.onSuccess();
    }
  }
}