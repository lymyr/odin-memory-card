export default function Header({clickedList, bestScore}) {
    return (
        <header>
            <p>Odin Memory Game</p>
            <div>
                <p>Score: {clickedList.length}</p>
                <p>Best Score: {bestScore}</p>
            </div>
        </header>
    )
}