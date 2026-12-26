// Opening the Christmas surprise. Spotify playback is handled by Spotify's own embed.
const welcome = document.getElementById("welcome");
const openGiftButton = document.getElementById("openGift");
const openWithoutMusicButton = document.getElementById("openWithoutMusic");

function openStory() {
  welcome.classList.add("hide");
  document.body.classList.remove("no-scroll");
  window.setTimeout(() => {
    if (welcome.isConnected) welcome.remove();
  }, 950);
}

openGiftButton.addEventListener("click", openStory);
openWithoutMusicButton.addEventListener("click", openStory);

// Spotify does not expose its embedded player's volume to the surrounding page.
// This button opens the same playlist in Spotify, where its native volume control works.
const spotifyVolumeButton = document.getElementById("spotifyVolumeButton");
if (spotifyVolumeButton) {
  spotifyVolumeButton.addEventListener("click", () => {
    window.open(
      "https://open.spotify.com/playlist/6W2Eud09DTLi72i4891gNS",
      "_blank",
      "noopener,noreferrer"
    );
  });
}

// Gentle snowfall across the page.
    const canvas = document.getElementById("snow");
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let flakes = [];

    function resizeSnow() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.min(95, Math.floor(width / 5));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.8 + 0.5,
        speed: Math.random() * 0.65 + 0.25,
        drift: Math.random() * 0.35 - 0.175
      }));
    }

    function drawSnow() {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(255, 248, 234, 0.75)";
      for (const flake of flakes) {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fill();
        flake.y += flake.speed;
        flake.x += flake.drift;
        if (flake.y > height + 5) {
          flake.y = -5;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 5) flake.x = -5;
        if (flake.x < -5) flake.x = width + 5;
      }
      requestAnimationFrame(drawSnow);
    }

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.addEventListener("resize", resizeSnow);
      resizeSnow();
      drawSnow();
    }

    // Open the gallery images in a full-screen viewer.
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");

    document.querySelectorAll(".photo img").forEach((image) => {
      image.addEventListener("click", () => {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightbox.classList.add("open");
      });
    });

    function closeLightbox() {
      lightbox.classList.remove("open");
      lightboxImage.src = "";
    }

    document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeLightbox();
    });

    // Reveal the final secret message.
    const secretButton = document.getElementById("secretButton");
    const secretMessage = document.getElementById("secretMessage");

    secretButton.addEventListener("click", () => {
      const isOpen = secretMessage.classList.toggle("open");
      secretButton.setAttribute("aria-expanded", String(isOpen));
      secretButton.textContent = isOpen
        ? "Close my little secret ♡"
        : "One last thing, darling… ♡";
    });


    // Christmas game: catch ten little hearts for a full love meter.
    const gameArea = document.getElementById("gameArea");
    const startGameButton = document.getElementById("startGame");
    const loveScore = document.getElementById("loveScore");
    const gameTime = document.getElementById("gameTime");
    const gameMessage = document.getElementById("gameMessage");
    const gameResult = document.getElementById("gameResult");
    const gameHint = document.getElementById("gameHint");
    let heartsCaught = 0;
    let secondsLeft = 30;
    let gameRunning = false;
    let spawnTimer = null;
    let clockTimer = null;

    function clearFallingHearts() {
      gameArea.querySelectorAll(".falling-heart").forEach((heart) => heart.remove());
    }

    function finishGame(won) {
      gameRunning = false;
      window.clearInterval(spawnTimer);
      window.clearInterval(clockTimer);
      clearFallingHearts();
      gameResult.hidden = false;
      if (won) {
        gameResult.innerHTML = "<div class='game-message-heart'>🎄💖🎄</div><p>100% of my heart, baby!</p><span>You caught all 10 hearts, Aishubaby. But even 100% isn't enough to show how much I love you. My love for you is way bigger than this little game, darling ❤️</span>";
        gameHint.textContent = "YOU DID IT BABYYYY!! ❤️ I LOVE YOU MORE THAN THIS GAME CAN SHOW!";
        startGameButton.textContent = "Play again, my angel ♡";
      } else {
        gameResult.innerHTML = "<div class='game-message-heart'>💝</div><p>You caught " + heartsCaught + " hearts, sweetheart!</p><span>That's " + (heartsCaught * 10) + "% of the little love meter. Have another go, baby. I know you can catch all 10 ❤️</span>";
        gameHint.textContent = "One more try, Aishubaby. Catch all 10 hearts!";
        startGameButton.textContent = "Try again, darling ♡";
      }
    }

    function catchHeart(heart) {
      if (!gameRunning || heart.dataset.caught === "yes") return;
      heart.dataset.caught = "yes";
      heart.remove();
      heartsCaught += 1;
      loveScore.textContent = Math.min(heartsCaught * 10, 100) + "%";
      if (heartsCaught >= 10) finishGame(true);
    }

    function dropHeart() {
      if (!gameRunning) return;
      const heart = document.createElement("button");
      heart.type = "button";
      heart.className = "falling-heart";
      heart.textContent = ["❤️", "💖", "💝", "💗"][Math.floor(Math.random() * 4)];
      heart.setAttribute("aria-label", "Catch this heart");
      heart.style.left = (4 + Math.random() * 88) + "%";
      heart.style.animationDuration = (3.1 + Math.random() * 1.2) + "s";
      heart.addEventListener("click", () => catchHeart(heart));
      gameArea.appendChild(heart);
      window.setTimeout(() => heart.remove(), 4700);
    }

    function startGame() {
      window.clearInterval(spawnTimer);
      window.clearInterval(clockTimer);
      clearFallingHearts();
      heartsCaught = 0;
      secondsLeft = 30;
      gameRunning = true;
      loveScore.textContent = "0%";
      gameTime.textContent = secondsLeft;
      gameMessage.style.display = "none";
      gameResult.hidden = true;
      gameResult.innerHTML = "";
      gameHint.textContent = "Quick baby! Tap every heart you see ❤️";
      startGameButton.textContent = "Catching hearts... ♡";
      startGameButton.disabled = true;
      dropHeart();
      spawnTimer = window.setInterval(dropHeart, 720);
      clockTimer = window.setInterval(() => {
        secondsLeft -= 1;
        gameTime.textContent = secondsLeft;
        if (secondsLeft <= 0) finishGame(heartsCaught >= 10);
      }, 1000);
    }

    startGameButton.addEventListener("click", () => {
      if (gameRunning) return;
      startGameButton.disabled = false;
      startGame();
    });

    const originalFinishGame = finishGame;
    finishGame = function (won) {
      originalFinishGame(won);
      startGameButton.disabled = false;
    };
