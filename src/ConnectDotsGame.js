import React, { useState, useEffect, useRef } from 'react';

const ConnectDotsGame = () => {
  const canvasRef = useRef(null);
  const [dots, setDots] = useState([]);
  const [connections, setConnections] = useState([]);
  const [currentDot, setCurrentDot] = useState(1);
  const [totalDots, setTotalDots] = useState(8);
  const [level, setLevel] = useState(1);
  const [showAllNumbers, setShowAllNumbers] = useState(false);
  const [hoveredDot, setHoveredDot] = useState(null);
  const [currentShapeName, setCurrentShapeName] = useState('');
  const [message, setMessage] = useState({ text: '', type: '', visible: false });
  const [difficulty, setDifficulty] = useState('medium');

  const styles = {
    gameContainer: {
      background: 'white',
      borderRadius: '15px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
      padding: '20px',
      maxWidth: '550px',
      width: '100%',
      textAlign: 'center',
      fontFamily: 'Arial, sans-serif',
      margin: '20px auto'
    },
    title: {
      color: '#333',
      marginBottom: '15px',
      fontSize: '24px',
      margin: '0 0 15px 0'
    },
    gameInfo: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '15px',
      fontSize: '16px',
      color: '#666'
    },
    currentNumber: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#ff6b6b',
      margin: '8px 0'
    },
    shapeInfo: {
      margin: '8px 0',
      fontSize: '14px',
      color: '#555',
      fontStyle: 'italic'
    },
    difficulty: {
      margin: '12px 0'
    },
    difficultyLabel: {
      fontSize: '14px',
      marginRight: '8px',
      color: '#333'
    },
    select: {
      padding: '6px 10px',
      fontSize: '14px',
      border: '2px solid #ddd',
      borderRadius: '6px',
      background: 'white'
    },
    canvasContainer: {
      border: '2px solid #ddd',
      borderRadius: '8px',
      margin: '15px 0',
      background: '#f9f9f9'
    },
    canvas: {
      display: 'block',
      cursor: 'pointer',
      borderRadius: '6px'
    },
    message: {
      margin: '12px 0',
      padding: '8px',
      borderRadius: '6px',
      fontSize: '16px',
      fontWeight: 'bold'
    },
    successMessage: {
      background: '#d4edda',
      color: '#155724',
      border: '1px solid #c3e6cb'
    },
    controls: {
      marginTop: '15px'
    },
    button: {
      background: '#667eea',
      color: 'white',
      border: 'none',
      padding: '8px 16px',
      fontSize: '14px',
      borderRadius: '6px',
      cursor: 'pointer',
      margin: '0 5px',
      transition: 'background 0.3s'
    },
    buttonHover: {
      background: '#5a67d8'
    },
    instructions: {
      textAlign: 'left',
      margin: '15px 0',
      padding: '12px',
      background: '#f8f9fa',
      borderRadius: '6px',
      borderLeft: '3px solid #667eea',
      fontSize: '13px'
    },
    instructionsTitle: {
      color: '#333',
      marginBottom: '8px',
      fontSize: '14px'
    },
    instructionsList: {
      color: '#666',
      paddingLeft: '18px',
      margin: 0
    },
    instructionsItem: {
      margin: '4px 0',
      fontSize: '12px'
    }
  };

  const shapeTemplates = {
    5: {
      'house': [
        {x: 200, y: 70}, {x: 120, y: 140}, {x: 120, y: 220}, 
        {x: 280, y: 220}, {x: 280, y: 140}
      ],
      'triangle': [
        {x: 200, y: 50}, {x: 140, y: 180}, {x: 260, y: 180},
        {x: 230, y: 210}, {x: 170, y: 210}
      ],
      'diamond': [
        {x: 200, y: 70}, {x: 140, y: 140}, {x: 200, y: 210},
        {x: 260, y: 140}, {x: 230, y: 100}
      ]
    },
    8: {
      'star': [
        {x: 200, y: 50}, {x: 220, y: 100}, {x: 270, y: 100}, {x: 240, y: 140},
        {x: 260, y: 190}, {x: 200, y: 160}, {x: 140, y: 190}, {x: 160, y: 140}
      ],
      'octagon': [
        {x: 240, y: 80}, {x: 270, y: 110}, {x: 270, y: 150}, {x: 240, y: 180},
        {x: 160, y: 180}, {x: 130, y: 150}, {x: 130, y: 110}, {x: 160, y: 80}
      ],
      'flower': [
        {x: 200, y: 70}, {x: 240, y: 90}, {x: 260, y: 130}, {x: 240, y: 170},
        {x: 200, y: 190}, {x: 160, y: 170}, {x: 140, y: 130}, {x: 160, y: 90}
      ]
    },
    12: {
      'complex_star': [
        {x: 200, y: 40}, {x: 220, y: 70}, {x: 260, y: 80}, {x: 240, y: 110},
        {x: 280, y: 140}, {x: 230, y: 150}, {x: 220, y: 190}, {x: 200, y: 170},
        {x: 180, y: 190}, {x: 170, y: 150}, {x: 120, y: 140}, {x: 160, y: 110}
      ],
      'spiral': [
        {x: 200, y: 50}, {x: 250, y: 65}, {x: 280, y: 95}, {x: 290, y: 140},
        {x: 270, y: 180}, {x: 240, y: 210}, {x: 190, y: 220}, {x: 140, y: 210},
        {x: 110, y: 180}, {x: 100, y: 140}, {x: 110, y: 100}, {x: 150, y: 80}
      ],
      'heart': [
        {x: 160, y: 100}, {x: 140, y: 85}, {x: 140, y: 70}, {x: 170, y: 60},
        {x: 200, y: 75}, {x: 230, y: 60}, {x: 260, y: 70}, {x: 260, y: 85},
        {x: 240, y: 100}, {x: 200, y: 140}, {x: 170, y: 180}, {x: 200, y: 200}
      ],
      'mandala': [
        {x: 200, y: 45}, {x: 240, y: 55}, {x: 270, y: 85}, {x: 285, y: 125},
        {x: 280, y: 165}, {x: 260, y: 190}, {x: 220, y: 210}, {x: 200, y: 220},
        {x: 180, y: 210}, {x: 140, y: 190}, {x: 120, y: 165}, {x: 115, y: 125}
      ],
      'butterfly': [
        {x: 160, y: 70}, {x: 135, y: 100}, {x: 120, y: 130}, {x: 135, y: 160},
        {x: 160, y: 180}, {x: 200, y: 200}, {x: 240, y: 180}, {x: 265, y: 160},
        {x: 280, y: 130}, {x: 265, y: 100}, {x: 240, y: 70}, {x: 200, y: 55}
      ],
      'geometric_web': [
        {x: 200, y: 45}, {x: 245, y: 60}, {x: 280, y: 95}, {x: 295, y: 140},
        {x: 280, y: 185}, {x: 245, y: 220}, {x: 200, y: 235}, {x: 155, y: 220},
        {x: 120, y: 185}, {x: 105, y: 140}, {x: 120, y: 95}, {x: 155, y: 60}
      ],
      'celtic_knot': [
        {x: 140, y: 85}, {x: 170, y: 60}, {x: 220, y: 60}, {x: 260, y: 85},
        {x: 280, y: 115}, {x: 260, y: 140}, {x: 280, y: 170}, {x: 260, y: 200},
        {x: 220, y: 220}, {x: 170, y: 220}, {x: 140, y: 200}, {x: 120, y: 170}
      ],
      'dragon_curve': [
        {x: 160, y: 55}, {x: 190, y: 70}, {x: 215, y: 90}, {x: 240, y: 120},
        {x: 260, y: 150}, {x: 240, y: 180}, {x: 210, y: 195}, {x: 180, y: 210},
        {x: 140, y: 195}, {x: 120, y: 165}, {x: 135, y: 135}, {x: 140, y: 105}
      ]
    }
  };

  const generateRandomShape = (numDots) => {
    const availableShapes = shapeTemplates[numDots];
    const shapeNames = Object.keys(availableShapes);
    const randomShapeName = shapeNames[Math.floor(Math.random() * shapeNames.length)];
    
    const shapeName = randomShapeName.replace('_', ' ').toUpperCase();
    const shapeData = availableShapes[randomShapeName].map((pos, index) => ({
      x: pos.x,
      y: pos.y,
      num: index + 1
    }));

    setCurrentShapeName(shapeName);
    return shapeData;
  };

  const shuffleNumbers = (dotsArray) => {
    const numbers = Array.from({length: dotsArray.length}, (_, i) => i + 1);
    
    for (let i = numbers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
    }
    
    return dotsArray.map((dot, index) => ({
      ...dot,
      num: numbers[index]
    }));
  };

  const startNewGame = () => {
    let numDots;
    switch(difficulty) {
      case 'easy': numDots = 5; break;
      case 'medium': numDots = 8; break;
      case 'hard': numDots = 12; break;
      default: numDots = 8;
    }

    setTotalDots(numDots);
    setCurrentDot(1);
    setConnections([]);
    setShowAllNumbers(false);
    setHoveredDot(null);
    
    const newDots = generateRandomShape(numDots);
    const shuffledDots = shuffleNumbers(newDots);
    setDots(shuffledDots);
    setMessage({ text: '', type: '', visible: false });
  };

  const shuffleCurrentNumbers = () => {
    const shuffledDots = shuffleNumbers([...dots]);
    setDots(shuffledDots);
    setCurrentDot(1);
    setConnections([]);
    setShowAllNumbers(false);
    setHoveredDot(null);
  };

  const clearLines = () => {
    setConnections([]);
    setCurrentDot(1);
    setShowAllNumbers(false);
    setHoveredDot(null);
    setMessage({ text: '', type: '', visible: false });
  };

  const toggleShowAllNumbers = () => {
    setShowAllNumbers(!showAllNumbers);
  };

  const findClickedDot = (x, y) => {
    const dotRadius = 20; 
    return dots.find(dot => {
      const distance = Math.sqrt((x - dot.x) ** 2 + (y - dot.y) ** 2);
      return distance <= dotRadius;
    });
  };

  const handleCanvasClick = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const clickedDot = findClickedDot(x, y);
    
    if (clickedDot && clickedDot.num === currentDot) {
      if (currentDot > 1) {
        const prevDot = dots.find(d => d.num === currentDot - 1);
        setConnections(prev => [...prev, { from: prevDot, to: clickedDot }]);
      }
      
      setCurrentDot(prev => prev + 1);
      
      if (currentDot >= totalDots) {
        setTimeout(() => gameComplete(), 100);
      }
    }
  };

  const handleCanvasMouseMove = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const hoveredDotFound = findClickedDot(x, y);
    setHoveredDot(hoveredDotFound);
  };

  const handleCanvasMouseLeave = () => {
    setHoveredDot(null);
  };

  const gameComplete = () => {
    setMessage({
      text: `Congratulations! You completed the ${currentShapeName} shape! 🎉`,
      type: 'success',
      visible: true
    });
    setLevel(prev => prev + 1);
    setTimeout(() => {
      startNewGame();
    }, 3000);
  };

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 3; 
    connections.forEach(connection => {
      ctx.beginPath();
      ctx.moveTo(connection.from.x, connection.from.y);
      ctx.lineTo(connection.to.x, connection.to.y);
      ctx.stroke();
    });


    dots.forEach(dot => {
      const isConnected = dot.num < currentDot;
      const isHovered = hoveredDot === dot;
      const isNumberOne = dot.num === 1 && currentDot === 1;
      
   
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, 20, 0, 2 * Math.PI); 
      if (isNumberOne) {
        ctx.fillStyle = '#ff6b6b';
      } else if (isConnected) {
        ctx.fillStyle = '#51cf66';
      } else {
        ctx.fillStyle = '#74c0fc';
      }
      
      ctx.fill();
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 2;
      ctx.stroke();
      
     
      ctx.fillStyle = '#333';
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      if (isNumberOne || isConnected || isHovered || showAllNumbers) {
        ctx.fillText(dot.num, dot.x, dot.y);
      } else {
        ctx.fillText('?', dot.x, dot.y);
      }
    });
  };

  useEffect(() => {
    startNewGame();
  }, [difficulty]);

  useEffect(() => {
    drawCanvas();
  }, [dots, connections, currentDot, hoveredDot, showAllNumbers]);

  return (
    <div style={styles.gameContainer}>
      <h1 style={styles.title}>Connect the Dots - Find Hidden Numbers</h1>
      
      <div style={styles.gameInfo}>
        <span>Level: {level}</span>
        <span>Connected: {currentDot - 1}/{totalDots}</span>
      </div>

      <div style={styles.currentNumber}>
        Find Number: <span>{currentDot}</span>
      </div>

      <div style={styles.shapeInfo}>
        Current Shape: <span>{currentShapeName}</span>
      </div>

      <div style={styles.difficulty}>
        <label style={styles.difficultyLabel} htmlFor="difficulty-select">Difficulty:</label>
        <select 
          id="difficulty-select" 
          value={difficulty} 
          onChange={(e) => setDifficulty(e.target.value)}
          style={styles.select}
        >
          <option value="easy">Easy (5 dots)</option>
          <option value="medium">Medium (8 dots)</option>
          <option value="hard">Hard (12 dots)</option>
        </select>
      </div>

      <div style={styles.canvasContainer}>
        <canvas 
          ref={canvasRef}
          width="400"
          height="280"
          style={styles.canvas}
          onClick={handleCanvasClick}
          onMouseMove={handleCanvasMouseMove}
          onMouseLeave={handleCanvasMouseLeave}
        />
      </div>

      {message.visible && (
        <div style={{...styles.message, ...styles.successMessage}}>
          {message.text}
        </div>
      )}

      <div style={styles.controls}>
        <button style={styles.button} onClick={startNewGame}>New Game</button>
        <button style={styles.button} onClick={clearLines}>Clear Lines</button>
        <button style={styles.button} onClick={toggleShowAllNumbers}>
          {showAllNumbers ? 'Hide Numbers' : 'Show All Numbers'}
        </button>
        <button style={styles.button} onClick={shuffleCurrentNumbers}>Shuffle Numbers</button>
      </div>

      <div style={styles.instructions}>
        <h3 style={styles.instructionsTitle}>How to Play:</h3>
        <ul style={styles.instructionsList}>
          <li style={styles.instructionsItem}><strong>Start with number 1</strong> - it's the only red dot at the beginning</li>
          <li style={styles.instructionsItem}><strong>Search for number 2</strong> - hover over dots to find it (no red highlighting!)</li>
          <li style={styles.instructionsItem}><strong>Continue sequence</strong> - find 3, 4, 5... by hovering and searching</li>
          <li style={styles.instructionsItem}><strong>Memory challenge</strong> - remember where you saw numbers!</li>
          <li style={styles.instructionsItem}>Use "Show All Numbers" if you get stuck</li>
        </ul>
      </div>
    </div>
  );
};

export default ConnectDotsGame;
