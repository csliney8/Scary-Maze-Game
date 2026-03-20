function playScream() {
  new Audio('scream.mp3').play();
}

function triggerJumpScare() {
  playScream();

  const overlay = document.querySelector('#jumpscare');
  overlay.classList.add('active');

  // Reveal the play-again button after the scare settles
  setTimeout(() => {
    document.querySelector('#play-again-btn').classList.add('visible');
  }, 3000);
}

document.querySelector('#play-again-btn').addEventListener('click', () => {
  window.location.reload();
});

// Boot the game
new Game();