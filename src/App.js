import { use, useEffect, useState } from 'react';

function Square({value, onSquareClick}) {

  return <button className="square" onClick={onSquareClick}>{value}</button>;
}

function Board({ xIsNext, squares, ancho, alto, onPlay }) {

  function handleClick(i) {

    if (squares[i] || calculateWinner(squares, alto, ancho)) {
      return;
    }

    const nextSquares = squares.slice();

    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares)
  }
    const winner = calculateWinner(squares, alto, ancho);
    let status;
    
    if(winner){
      status = 'Winner: ' + winner;
    }else{
      status = 'Next Player: ' + (xIsNext ? 'X' : 'O');
    }

    console.log(squares)
  return (
    <>
      <div className="status">{status}</div>
      <div className="board-row">
        {squares.map((square, index) => (
          <Square key={index} value={square} onSquareClick={() => handleClick(index)} />
        ))}
      </div>
    </>  
        ); 
      /* <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div> */     
}

function calculateWinner(squares){

  // horizontal
  for(let i = 0; i < squares.length; i+=3){
    if(squares[i] && squares[i] === squares[i+1] && squares[i] === squares[i+2]){
      return squares[i]
    }
  }

  //vertical
  for(let i = 0; i < 3; i++){ // fila * ancho tablero + i = columna
    if(squares[i] && squares[i] === squares[1 * 3 + i ] && squares[i] === squares[2 * 3 + i]){
      return squares[i]
    }
  }

  //diagonal principal
  for(let i = 0; i < squares.length; i++){ // fila * ancho tablero + col

    if(Math.floor(i/3 === i % 3)){ //FILA === COLUMNA ---> CORREGIR PORQUE SE ROMPE EN TABLERO 4X3

      if(squares[i] && squares[i] === squares[1 * (3 + 1)] && squares[i] === squares[2 * (3 + 1)]){ 
        return squares[i]
      }
    }
  }

  //diagonal secundaria
  for (let i = 0; i < squares.length; i++) {  // fila * ancho tablero + col

    if (Math.floor(i / 3) + (i % 3) === 3 - 1) { 
      let i = 0 * (3) + 2;
      if (squares[i] && squares[i] === squares[1 * 3 + 1] && squares[i] === squares[2 * 3 + 0]){ 
        return squares[i];
      }
    }
  }
  return null;
}


export default function Game(){
  const [{alto, ancho}, setBoardDimensions] = useState({alto: 3, ancho: 3});
  const [history, setHistory] = useState([Array(alto * ancho).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [currentHover, setCurrentHover] = useState(null);

  useEffect(() => { 
    // Resetear history
    setHistory([Array(alto * ancho).fill(null)]);
  }, [alto, ancho])


  const xIsNext = currentMove % 2 === 0;
  const tableShow = currentHover !== null ? currentHover : currentMove;
  const currentSquares = history[tableShow];    

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = 'Ir al movimiento #' + move;
    } else {
      description = 'Ir al inicio del juego';
    }
    return (
      <li key={move}>
        <button
          onMouseOver={() => setCurrentHover(move)} onMouseOut={() => setCurrentHover(null)} onClick={() => jumpTo(move)}> {description}
        </button>
      </li>
    );
  });

  return(
    <div className='game'>
      <div className='game-board'>
        <FormularioBoard onChange={setBoardDimensions} /><br></br>
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} ancho={ancho} alto={alto}/>
      </div>
      <div className='game-info'>
        <ol>{moves}</ol>
      </div>
    </div>
  );
}


function FormularioBoard({ onChange }) {
    const [filas, setFilas] = useState(3);
    const [columnas, setColumnas] = useState(3);
  // Reiniciar history al cambiar los valores

  return (
    <form>
      <label> Filas:<input type="number" value={filas} onChange={(e) => setFilas(e.target.value)} /> </label> 
      <label> Columnas: <input type="number" value={columnas} onChange={(e) => setColumnas(e.target.value)}/> </label>
      <button type="button" onClick={() => onChange({ alto: parseInt(filas), ancho: parseInt(columnas) })}>Enviar</button>
    </form>
  );
}
