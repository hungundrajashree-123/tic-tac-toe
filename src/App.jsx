import { useState } from 'react'

function App() {
  const [cells, setCells] = useState(Array(9).fill(''))
  const [isXTurn, setIsXTurn] = useState(true)

  function checkWinner(board) {
    const winningPatterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],

      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],

      [0, 4, 8],
      [2, 4, 6],
    ]

    for (let pattern of winningPatterns) {
      const [a, b, c] = pattern

      if (
        board[a] &&
        board[a] === board[b] &&
        board[a] === board[c]
      ) {
        return board[a]
      }
    }

    return null
  }

  const winner = checkWinner(cells)
  const isDraw = !winner && cells.every(cell => cell !== '')
  function handleClick(index) {
    if (cells[index] !== '' || winner) {
      return
    }

    const newCells = [...cells]

    newCells[index] = isXTurn ? 'X' : 'O'

    setCells(newCells)
    setIsXTurn(!isXTurn)
  }
function resetGame() {
  setCells(Array(9).fill(''))
  setIsXTurn(true)
}

  return (
    <div className="container">
      <h1>Tic Tac Toe</h1>

      <h2>
  {winner
    ? `Winner: ${winner}`
    : isDraw
    ? 'Draw Game!'
    : `Current Turn: ${isXTurn ? 'X' : 'O'}`}
</h2>
      <div className="board">
        {cells.map((cell, index) => (
          <button
            key={index}
            className="cell"
            onClick={() => handleClick(index)}
          >
            {cell}
          </button>
        ))}
      </div>
      <button onClick={resetGame}>
  Reset Game
</button>
    </div>
  )
}

export default App