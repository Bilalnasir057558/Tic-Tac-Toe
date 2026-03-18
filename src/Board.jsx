import { useState } from "react";

export default function Board() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [nextPlayer, setNextPlayer] = useState("X");
  const [winner, setWinner] = useState("");

  const winningLines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const calculateWinner = (newBoard) => {
    for (let [a, b, c] of winningLines) {
      if (
        newBoard[a] &&
        newBoard[a] === newBoard[b] &&
        newBoard[a] === newBoard[c]
      ) {
        return newBoard[a];
      }
    }

    if (newBoard.every((cell) => cell !== "")) {
      return "draw";
    }

    return null;
  };

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = nextPlayer;

    setBoard(newBoard);

    const result = calculateWinner(newBoard);
    if (result) {
      setWinner(result);
    }

    setNextPlayer((prev) => (prev === "X" ? "O" : "X"));
  };

  const ResetGame = () => {
    setBoard(Array(9).fill(""));
    setWinner("");
    setNextPlayer("X");
  };

  return (
    <div className="game">
      <h1>Tic Tac Toe</h1>
      {winner ? (
        <h3>{winner === "draw" ? "It's a draw" : `Winner: ${winner}`}</h3>
      ) : (
        <h3>Next Player: {nextPlayer}</h3>
      )}

      <div className="board">
        {board.map((value, index) => (
          <button
            key={index}
            className="square"
            onClick={() => handleClick(index)}
          >
            {value}
          </button>
        ))}
      </div>

      <button id="reset" onClick={ResetGame}>
        Reset
      </button>
    </div>
  );
}
