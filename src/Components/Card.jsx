export default function Card({src="", name, shuffleCards}) {
    return (
        <>
        <div className="card" onClick={shuffleCards}>
            <div>
                {src == "" ? <p>{`Error fetching "${name}" from GIPHY`}</p> : <img src={src}></img>}
            </div>
            <p>{name}</p>
        </div>
        </>
    )
}