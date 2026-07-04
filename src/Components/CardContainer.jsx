import { useEffect, useState } from "react";
import Card from "./Card.jsx"
import Loading from "./Loading.jsx";

const Characters = ['Luffy', 'Usopp', 'Chopper', 'Zoro', 
                    'Sanji', 'Nami', 'Robin', 'Franky', 
                    'Brook', 'Loki', 'Satoru Gojo', 'Lebron James']
const queries = Characters.map((char) => {
        const cleaned = char.split(' ').join('+')
        let s = cleaned;
        if (char != 'Lebron James' || char != 'Satoru Gojo') s = `One+Piece+${cleaned}`
        // still focusing on frontend concepts. ik exposing api key is insecure.
        return `https://api.giphy.com/v1/gifs/translate?api_key=k0rSzliAAGAOAMG4PfE3CvyafMuyqhZr&s=${s}`
    })

async function getGifData() {
    const results = []
    try {
        const parallelFetch = await Promise.allSettled(queries.map((query) => fetch(query)))
        const parallelExtract = await Promise.allSettled(
            parallelFetch.map((res) => 
                res.status == "fulfilled" && res.value.ok ? res.value.json() : Promise.resolve("")))
        const srcList = parallelExtract.map((payload) => {
            if (payload.value.data) return payload.value.data.images.original.url
            else return payload.value
        })

        for (const [i, source] of srcList.entries()) {
            results.push({
                src: source,
                name: Characters[i]
            })
        }
    } catch(e) {
        console.error("Something went wrong: " + e)
    }
    return results
}

let hasFetched = false;

export default function CardContainer({
    clickedList, 
    setClickedList,
    bestScore,
    setBestScore
}) {
    const [gifData, setGifData] = useState(null)

    function handleCardClick(name) {
        if (clickedList.includes(name)) {
            if (bestScore < clickedList.length) setBestScore(clickedList.length)
            setClickedList([])
        }
        else {
            setClickedList([...clickedList, name])
        }
        setGifData([...gifData].sort(() => Math.random() < 0.5))
    }
    useEffect(() => {
        if (!hasFetched) {
            console.log("Fetching Data")
            getGifData().then((res) => setGifData(res.sort(() => Math.random() < 0.5)))
            console.log("Data Fetched")
        }
        return () => hasFetched = true
    }, [])

    return (
        <>
            {
                gifData != null ? 
                    <div className="card-container">
                        {gifData.map((data) => {
                            return <Card 
                            src={data.src} 
                            name={data.name} 
                            handleCardClick={handleCardClick}
                            key={data.name}></Card>
                        }) }
                    </div>
                : 
                    <Loading></Loading>
            }
        </>
    )
}