export default function Header({score, bestScore}) {
    return (
        <header>
            <p>Odin Memory Game</p>
            <div>
                <p>Score: {score}</p>
                <p>Best Score: {bestScore}</p>
            </div>
        </header>
    )
}