
import React, { useRef, useEffect, useState } from "react";

const ThiefRunner = () => {
  const canvasRef = useRef(null);
  const [canvasSize, setCanvasSize] = useState({ width: 800, height: 300 });

  useEffect(() => {
    const updateCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      const maxLogicalWidth = 800;
      const maxLogicalHeight = 300;
      const availableWidth = window.innerWidth * 0.9;
      let scaleFactor = availableWidth / maxLogicalWidth;
      if (scaleFactor > 1) scaleFactor = 1;

      const internalWidth = maxLogicalWidth * scaleFactor * dpr;
      const internalHeight = maxLogicalHeight * scaleFactor * dpr;

      setCanvasSize({ width: internalWidth, height: internalHeight });
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);
    return () => window.removeEventListener("resize", updateCanvasSize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const waitForLayout = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 50 || rect.height < 50) {
        requestAnimationFrame(waitForLayout);
        return;
      }

      const ctx = canvas.getContext("2d");

      canvas.width = canvasSize.width;
      canvas.height = canvasSize.height;

      const dpr = window.devicePixelRatio || 1;
      canvas.style.width = canvasSize.width / dpr + "px";
      canvas.style.height = canvasSize.height / dpr + "px";

      const groundY = canvas.height - 50 * (canvas.height / 300);

      let isPaused = false;
      let gameOver = false;
      let score = 0;
      let coinScore = 0;
      let frameCount = 0;
      let baseSpeed = 5;
      let speedIncrement = 0.001;
      let obstacleCount = 0;

      const gravity = 0.6 * (canvas.height / 300);
      const jumpPower = -12 * (canvas.height / 300);

      const player = {
        x: 50 * (canvas.width / 800),
        y: groundY - 60 * (canvas.height / 300),
        width: 30 * (canvas.width / 800),
        height: 60 * (canvas.height / 300),
        velocityY: 0,
        jumping: false,
      };

      const playerImage = new Image();
      const coinImage = new Image();

      let imagesLoaded = 0;
      const totalImages = 2;

      const checkImagesLoaded = () => {
        imagesLoaded++;
        if (imagesLoaded === totalImages) loop();
      };

      playerImage.onload = checkImagesLoaded;
      coinImage.onload = checkImagesLoaded;
      playerImage.onerror = checkImagesLoaded;
      coinImage.onerror = checkImagesLoaded;

      playerImage.src = "/thief.png";
      coinImage.src = "/coin.png";

      let obstacles = [];
      let coins = [];

      const spawnObstacle = () => {
        const height = Math.random() < 0.6 ? 30 : 60;
        const obstacle = {
          x: canvas.width,
          y: groundY - height * (canvas.height / 300),
          width: 25 * (canvas.width / 800),
          height: height * (canvas.height / 300),
          speed: baseSpeed,
        };
        obstacles.push(obstacle);
        obstacleCount++;
        spawnCoinAboveObstacle(obstacle);
        if (obstacleCount % (Math.floor(Math.random() * 3) + 3) === 0) spawnCoinsInGap();
      };

      const spawnCoinAboveObstacle = (obstacle) => {
        coins.push({
          x: obstacle.x + obstacle.width / 2 - 10 * (canvas.width / 800),
          y: obstacle.y - 60 * (canvas.height / 300),
          width: 20 * (canvas.width / 800),
          height: 20 * (canvas.height / 300),
          speed: baseSpeed,
        });
      };

      const spawnCoinsInGap = () => {
        const gapY = groundY - 150 * (canvas.height / 300);
        const offset = 80 * (canvas.width / 800);
        coins.push({ x: canvas.width + offset, y: gapY, width: 20 * (canvas.width / 800), height: 20 * (canvas.height / 300), speed: baseSpeed });
        coins.push({ x: canvas.width + offset + 40 * (canvas.width / 800), y: gapY, width: 20 * (canvas.width / 800), height: 20 * (canvas.height / 300), speed: baseSpeed });
      };

      const drawPlayer = () => ctx.drawImage(playerImage, player.x, player.y, player.width, player.height);
      const updatePlayer = () => {
        if (!isPaused && !gameOver) {
          player.velocityY += gravity;
          player.y += player.velocityY;
          if (player.y + player.height >= groundY) {
            player.y = groundY - player.height;
            player.velocityY = 0;
            player.jumping = false;
          }
        }
      };

      const drawObstacles = () => {
        ctx.fillStyle = "#d00";
        obstacles.forEach((obs) => ctx.fillRect(obs.x, obs.y, obs.width, obs.height));
      };

      const drawCoins = () => coins.forEach((coin) => ctx.drawImage(coinImage, coin.x, coin.y, coin.width, coin.height));
      const updateObstacles = () => {
        if (!isPaused && !gameOver) {
          obstacles.forEach((obs) => (obs.x -= obs.speed));
          obstacles = obstacles.filter((obs) => obs.x + obs.width > 0);
        }
      };

      const updateCoins = () => {
        if (!isPaused && !gameOver) {
          coins.forEach((coin) => (coin.x -= coin.speed));
          coins = coins.filter((coin) => coin.x + coin.width > 0);
        }
      };

      const detectCollision = () => {
        for (const obs of obstacles) {
          if (
            player.x + player.width > obs.x &&
            player.x < obs.x + obs.width &&
            player.y + player.height > obs.y &&
            player.y < obs.y + obs.height
          ) {
            gameOver = true;
            break;
          }
        }
      };

      const collectCoins = () => {
        coins = coins.filter((coin) => {
          if (
            player.x + player.width > coin.x &&
            player.x < coin.x + coin.width &&
            player.y + player.height > coin.y &&
            player.y < coin.y + coin.height
          ) {
            coinScore++;
            return false;
          }
          return true;
        });
      };

      const drawGround = () => {
        ctx.fillStyle = "#2ecc71";
        ctx.fillRect(0, groundY, canvas.width, 50 * (canvas.height / 300));
      };

      const drawScore = () => {
        ctx.fillStyle = "#000";
        ctx.font = `${20 * (canvas.height / 300)}px Arial`;
        ctx.fillText("Score: " + score, 10 * (canvas.width / 800), 25 * (canvas.height / 300));
        ctx.fillText("Coins: " + coinScore, 10 * (canvas.width / 800), 50 * (canvas.height / 300));
      };

      const drawGameOver = () => {
        ctx.fillStyle = "#000";
        ctx.font = `${40 * (canvas.height / 300)}px Arial`;
        ctx.fillText("Game Over!", canvas.width / 2 - 120 * (canvas.width / 800), canvas.height / 2);
        ctx.font = `${20 * (canvas.height / 300)}px Arial`;
        ctx.fillText("Click Restart to Play Again", canvas.width / 2 - 120 * (canvas.width / 800), canvas.height / 2 + 40 * (canvas.height / 300));
      };

      const drawControls = () => {
        ctx.fillStyle = isPaused ? "#aaa" : "#fff";
        ctx.fillRect(canvas.width - 150 * (canvas.width / 800), 10 * (canvas.height / 300), 70 * (canvas.width / 800), 30 * (canvas.height / 300));
        ctx.strokeStyle = "#333";
        ctx.strokeRect(canvas.width - 150 * (canvas.width / 800), 10 * (canvas.height / 300), 70 * (canvas.width / 800), 30 * (canvas.height / 300));
        ctx.fillStyle = "#000";
        ctx.font = `${14 * (canvas.height / 300)}px Arial`;
        ctx.textAlign = "center";
        ctx.fillText(isPaused ? "Resume" : "Pause", canvas.width - 115 * (canvas.width / 800), 28 * (canvas.height / 300));

        ctx.fillStyle = "#fff";
        ctx.fillRect(canvas.width - 70 * (canvas.width / 800), 10 * (canvas.height / 300), 70 * (canvas.width / 800), 30 * (canvas.height / 300));
        ctx.strokeStyle = "#333";
        ctx.strokeRect(canvas.width - 70 * (canvas.width / 800), 10 * (canvas.height / 300), 70 * (canvas.width / 800), 30 * (canvas.height / 300));
        ctx.fillStyle = "#000";
        ctx.fillText("Restart", canvas.width - 35 * (canvas.width / 800), 28 * (canvas.height / 300));

        ctx.textAlign = "start";
      };

      const pauseGame = () => (isPaused = !isPaused);
      const restartGame = () => {
        gameOver = false;
        isPaused = false;
        score = 0;
        coinScore = 0;
        frameCount = 0;
        baseSpeed = 5;
        obstacleCount = 0;
        player.y = groundY - player.height;
        player.velocityY = 0;
        player.jumping = false;
        obstacles = [];
        coins = [];
      };

      const handleCanvasClick = (e) => {
        const rect = canvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;
        const widthRatio = rect.width / canvas.width;
        const heightRatio = rect.height / canvas.height;
        const logicalX = clickX / widthRatio;
        const logicalY = clickY / heightRatio;

        const pauseBtn = {
          x: canvas.width - 150 * (canvas.width / 800),
          y: 10 * (canvas.height / 300),
          w: 70 * (canvas.width / 800),
          h: 30 * (canvas.height / 300),
        };

        const restartBtn = {
          x: canvas.width - 70 * (canvas.width / 800),
          y: 10 * (canvas.height / 300),
          w: 70 * (canvas.width / 800),
          h: 30 * (canvas.height / 300),
        };

        if (
          logicalX >= pauseBtn.x && logicalX <= pauseBtn.x + pauseBtn.w &&
          logicalY >= pauseBtn.y && logicalY <= pauseBtn.y + pauseBtn.h
        ) {
          pauseGame();
          return;
        }

        if (
          logicalX >= restartBtn.x && logicalX <= restartBtn.x + restartBtn.w &&
          logicalY >= restartBtn.y && logicalY <= restartBtn.y + restartBtn.h
        ) {
          restartGame();
          return;
        }

        if (!player.jumping && !isPaused && !gameOver) {
          player.velocityY = jumpPower;
          player.jumping = true;
        }
      };

      const handleKeydown = (e) => {
        if (e.code === "Space" && !player.jumping && !isPaused && !gameOver) {
          player.velocityY = jumpPower;
          player.jumping = true;
        }
      };

      const loop = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawGround();
        updatePlayer();
        drawPlayer();
        if (!isPaused && !gameOver) {
          if (frameCount % 75 === 0) spawnObstacle();
          score++;
          baseSpeed += speedIncrement;
          obstacles.forEach((obs) => (obs.speed = baseSpeed));
          coins.forEach((coin) => (coin.speed = baseSpeed));
        }
        updateObstacles();
        drawObstacles();
        updateCoins();
        drawCoins();
        detectCollision();
        collectCoins();
        drawScore();
        drawControls();
        if (gameOver) drawGameOver();
        else if (isPaused) {
          ctx.fillStyle = "#000";
          ctx.font = `${40 * (canvas.height / 300)}px Arial`;
          ctx.fillText("Paused", canvas.width / 2 - 80 * (canvas.width / 800), canvas.height / 2);
        }
        frameCount++;
        requestAnimationFrame(loop);
      };

      canvas.addEventListener("click", handleCanvasClick);
      document.addEventListener("keydown", handleKeydown);
      return () => {
        canvas.removeEventListener("click", handleCanvasClick);
        document.removeEventListener("keydown", handleKeydown);
      };
    };

    waitForLayout();
  }, [canvasSize]);

  return (
    <div style={{ margin: 0, overflow: "hidden", background: "#f0f0f0", fontFamily: "Arial, sans-serif", display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
      <canvas ref={canvasRef} style={{ background: "#ccefff", border: "2px solid #333", display: "block", width: "100%", height: "auto", maxWidth: "100%", borderRadius: "10px" }} />
    </div>
  );
};

export default ThiefRunner;

