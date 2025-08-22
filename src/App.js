import FormularioBoard from "./settings";
import calculateWinner from "./winner";
import { use, useEffect, useState } from "react";

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, ancho, onPlay, alto }) {
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares, ancho)) {
      return;
    }

    const nextSquares = squares.slice();

    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares);
  }
  const winner = calculateWinner(squares, ancho);
  let status;

  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next Player: " + (xIsNext ? "X" : "O");
  }

  console.log(squares);
  console.log(squares.length / ancho);
  return (
    <>
      <div className="status">{status}</div>
      <div className="board">
        {[...Array(alto)].map((_, filaIndex) => {
          const start = filaIndex * ancho;
          const end = start + ancho;
          const filaSquares = squares.slice(start, end);

          return (
            <div key={filaIndex} className="board-row">
              {filaSquares.map((square, columnaIndex) => {
                const index = start + columnaIndex;
                return (
                  <Square
                    key={index}
                    value={square}
                    onSquareClick={() =>   (index)}
                  />
                );
              })}
            </div>
          );
        })}
      </div>
    </>
  );
}

function Game({ alto, ancho }) {
  const [history, setHistory] = useState([Array(alto * ancho).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [currentHover, setCurrentHover] = useState(null);

  const xIsNext = currentMove % 2 === 0;
  const tableShow = currentHover !== null ? currentHover : currentMove;
  const currentSquares = history[tableShow];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

    useEffect(() =>{
      setHistory([Array (alto * ancho).fill(null)]);
      setCurrentMove(0);
      setCurrentHover(null);
    },[alto, ancho])
  

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = "Ir al movimiento #" + move;
    } else {
      description = "Ir al inicio del juego";
    }
    return (
      <li key={move}>
        <button
          onMouseOver={() => setCurrentHover(move)}
          onMouseOut={() => setCurrentHover(null)}
          onClick={() => jumpTo(move)}
        >
          {" "}
          {description}
        </button>
      </li>
    );
  });

  return (
    <div className="game">
      <div className="game-board">
        <br></br>
        <Board
          xIsNext={xIsNext}
          squares={currentSquares}
          onPlay={handlePlay}
          ancho={ancho}
          alto={alto}
        />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}

export default function Settings() {
  const [ancho, setAncho] = useState(5);
  const [alto, setAlto] = useState(4);

  
  
  function dimension({alto, ancho}){
    setAlto(alto)
    setAncho(ancho)
  }
  


  return (
    <>
      <FormularioBoard alto={alto} ancho={ancho} onChange={dimension} />

      <Game ancho={ancho} alto={alto} />
    </>
  );
}
