export default function Card({
    src="", 
    name, 
    handleCardClick
}) {
    return (
        <>
        <div className="card" onClick={() => handleCardClick(name)}>
            <p>WANTED</p>
            <div className="img-wrapper">
                {src == "" ? <p>{`Error fetching "${name}" from GIPHY`}</p> : <img src={src}></img>}
            </div>
            <p>DEAD OR ALIVE</p>
            <p>{name}</p>
        </div>
        </>
    )
}