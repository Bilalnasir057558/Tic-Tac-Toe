import { useState } from "react"

export default function Board() {
    const [board, setBoard] = useState(Array(9).fill(""));
    const [nextPlayer, setNextPlayer] = useState("X");
    const [winner, setWinner] = useState("");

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