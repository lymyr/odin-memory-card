export default function Header({clickedList, bestScore}) {
    return (
        <header>
            <p>Odin Memory Game</p>
            <div>
                <p><b>Score:</b> {clickedList.length}</p>
                <p><b>Best Score:</b> {bestScore}</p>
            </div>
        </header>
    )
}