export default function calculateWinner(squares, ancho) {
  // horizontal
  for (let i = 0; i < squares.length; i += ancho) {
    for (let j = 0; j < ancho - 2; j++) {
      const puntero = i + j;
      if (
        squares[puntero] &&
        squares[puntero] === squares[puntero + 1] &&
        squares[puntero] === squares[puntero + 2]
      ) {
        return squares[puntero];
      }
    }
  }

  //vertical
  const altura = squares.length / ancho;
  for (let columna = 0; columna < ancho; columna++) {
    // fila * ancho tablero + i = columna
    for (let fila = 0; fila < altura - 2; fila++) {
      const puntero = columna + (fila * ancho);
      if (
        squares[puntero] &&
        squares[puntero] === squares[1 * ancho + puntero] &&
        squares[puntero] === squares[2 * ancho + puntero]
      ) {
        return squares[puntero];
      }
    }
  }

  //diagonal principal
for (let i = 0; i < squares.length; i++) {
  for (let j = 0; j < altura - 2; j++) {
    const puntero = j * (ancho + 1);
    if (
      squares[puntero] &&
      squares[puntero] === squares[puntero + (ancho + 1)] &&
      squares[puntero] === squares[puntero + 2 * (ancho + 1)]
    ) {
      return squares[puntero];
    }
  }
}

  //diagonal secundaria
  for (let i = 0; i < squares.length; i++) {
    // fila * ancho tablero + col

    if (Math.floor(i / 3) + (i % 3) === 3 - 1) {
      let i = 0 * 3 + 2;
      if (
        squares[i] &&
        squares[i] === squares[1 * 3 + 1] &&
        squares[i] === squares[2 * 3 + 0]
      ) {
        return squares[i];
      }
    }
  }
  return null;
}