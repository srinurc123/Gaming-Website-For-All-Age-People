import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import TechQuizGame from './TechQuizGame'; 
import ThiefRunner from "./ThiefRunner"; 
import ConnectDotsGame from "./ConnectDotsGame";


function AgePopup({ onSelect }) {
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      background: 'rgba(0,0,0,0.4)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999
    }}>
      <div style={{
        background: 'white', padding: '2rem', borderRadius: '1rem', textAlign: 'center'
      }}>
        <h2 style={{background :'black', color: 'white', padding: '0.5rem', margin: '0 0 1rem 0'}}>Select Your Age Group</h2>
        <button className="form-btn" style={{margin:'10px'}} onClick={() => onSelect('3-8')}>3 - 8</button>
        <button className="form-btn" style={{margin:'10px'}} onClick={() => onSelect('8-12')}>8 - 12</button>
        <button className="form-btn" style={{margin:'10px'}} onClick={() => onSelect('12-25')}>12 - 25</button>
        <button className="form-btn" style={{margin:'10px'}} onClick={() => onSelect('25-60')}>25 - 60</button>
      </div>
    </div>
  );
}


function SlidingPuzzle() {
  const SIZE = 3;
  const [tiles, setTiles] = useState([]);


  useEffect(() => { setTiles(generateSolvablePuzzle()); }, []);


  function generateSolvablePuzzle() {
    let arr;
    do {
      arr = shuffle([...Array(SIZE * SIZE).keys()]);
    } while (!isSolvable(arr) || isSolved(arr));
    return arr;
  }


  function shuffle(array) {
    const a = [...array];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }


  function isSolved(arr) {
    for (let i = 0; i < SIZE * SIZE - 1; i++) {
      if (arr[i] !== i + 1) return false;
    }
    return arr[SIZE * SIZE - 1] === 0;
  }


  function isSolvable(arr) {
    let inv = 0;
    for (let i = 0; i < arr.length; i++) {
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] && arr[j] && arr[i] > arr[j]) inv++;
      }
    }
    return inv % 2 === 0;
  }


  const zeroIndex = tiles.indexOf(0);


  function canMove(idx) {
    const up = idx - SIZE;
    const down = idx + SIZE;
    const left = idx % SIZE !== 0 ? idx - 1 : -1;
    const right = idx % SIZE !== SIZE - 1 ? idx + 1 : -1;
    return [up, down, left, right].includes(zeroIndex);
  }


  function handleClick(idx) {
    if (tiles[idx] === 0) return;
    if (canMove(idx)) {
      const newTiles = [...tiles];
      newTiles[zeroIndex] = newTiles[idx];
      newTiles[idx] = 0;
      setTiles(newTiles);
    }
  }


  useEffect(() => {
    if (isSolved(tiles) && tiles.length) {
      setTimeout(() => alert("Congratulations! You solved the puzzle!"), 200);
    }
  }, [tiles]);


  function restart() { setTiles(generateSolvablePuzzle()); }


  return (
    <div style={{
      margin: '2rem auto', padding: '2rem', border: '2px solid #fff',
      borderRadius: '1rem', maxWidth: '400px', background: '#eef6fa',
      display: "flex", flexDirection: "column", alignItems: "center"
    }}>
      <h3 style={{color:'#2a4769ff', marginTop:'-10px', marginBottom:'10px'}}>Sliding Puzzle Game</h3>
      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${SIZE}, 70px)`,
        gridGap: 7,
        margin: "1rem auto"
      }}>
        {tiles.map((tile, idx) => (
          <div
            key={idx}
            onClick={() => handleClick(idx)}
            style={{
              width: 70,
              height: 50,
              background: tile === 0 ? '#ccc' : '#3a7ca5',
              color: tile === 0 ? '#ccc' : 'white',
              fontSize: "2rem",
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 9,
              cursor: tile === 0 ? 'default' : 'pointer',
              boxShadow: '0 2px 5px rgba(0,0,0,0.21)'
            }}
            aria-label={tile === 0 ? 'empty' : `tile ${tile}`}
            tabIndex={tile === 0 ? -1 : 0}
          >
            {tile !== 0 ? tile : ""}
          </div>
        ))}
      </div>
      <button onClick={restart} className="form-btn" style={{marginTop: "1.4rem"}}>Restart</button>
    </div>
  );
}


function StaticPage() {
  const [ageGroup, setAgeGroup] = useState(null);
  const navigate = useNavigate();


  function handleLogout() {
    localStorage.removeItem("loggedIn");
    navigate("/");
  }


  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100vw',
        background: '#d8c8d5ff',
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {!ageGroup && <AgePopup onSelect={setAgeGroup} />}
      
      {ageGroup === "3-8" && (
        <div className="thief-runner-wrapper"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '90vw',
          maxWidth: '800px',
          height: 'auto',
          minHeight:'auto',
          padding:'20px',
          background: 'transparent',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <ThiefRunner />
        </div>
      )}
      
      {ageGroup === "25-60" && (
        <div className="connect-dots-wrapper"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '90vw',
          maxWidth: '600px',
          height: 'auto',
          minHeight:'auto',
          padding:'20px',
          background: 'transparent',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <ConnectDotsGame />
        </div>
      )}

      {/* Card with Level-1 only shows for 8-12 and 12-25 age groups */}
      {(ageGroup === "8-12" || ageGroup === "12-25") && (
        <div
          className="card-1"
          style={{
            background: 'linear-gradient(135deg, #68afaeff, #6d65b1ff)',
            color: 'white',
            borderRadius: '1rem',
            minWidth: 110,
            width: '80vw',
            maxWidth: 360,
            maxHeight: 'calc(75vh - 2.5rem)',
            marginTop: 20,
            marginLeft: 20,
            padding: '1.2rem 1.1rem 1.4rem 1.1rem',
            boxShadow: '0 2px 7px #8881',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            position: 'absolute',
            top: -2, left: -1,
            overflow: 'auto'
          }}
        >
          <h1 style={{ fontSize: '1.7rem', marginTop: '-4px', marginBottom: '-1rem', marginLeft:'5rem' }}>Level - 1</h1>
          {ageGroup === "8-12" && <SlidingPuzzle />}
          {ageGroup === "12-25" && <TechQuizGame />}
        </div>
      )}
      
      <button
        onClick={handleLogout}
        style={{
          position: "fixed",
          bottom: "10px",
          left: "50%",
          transform: "translateX(-50%)",
          padding: "8px 16px",
          backgroundColor: "#e63946",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          zIndex: 1000,
        }}
      >
        Logout
      </button>
    </div>
  );
}


export default StaticPage;
