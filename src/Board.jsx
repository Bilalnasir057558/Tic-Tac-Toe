import { useState } from "react"

export default function Board() {
    const [board, setBoard] = useState(Array(9).fill(""));
    const [nextPlayer, setNextPlayer] = useState("X");
    const [winner, setWinner] = useState("");

    const handleClick = (index) => {
        if(board[index] || winner) return;

        const newBoard = [...board];
        newBoard[index] = nextPlayer;

        setBoard(newBoard);

        setNextPlayer(prev => prev === "X" ? "O" : "X");
    }

    const ResetGame = () => {
        setBoard(Array(9).fill(""));
        setWinner("");
        setNextPlayer("X");
    }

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
    )
}