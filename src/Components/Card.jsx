export default function Card({
    src="", 
    name, 
    handleCardClick
}) {
    return (
        <>
        <div className="card" onClick={() => handleCardClick(name)}>
            <div>
                {src == "" ? <p>{`Error fetching "${name}" from GIPHY`}</p> : <img src={src}></img>}
            </div>
            <p>{name}</p>
        </div>
        </>
    )
}