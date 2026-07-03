import { useEffect, useState } from "react";
import Card from "./Card.jsx"

// const Characters = ['Luffy', 'Usopp', 'Chopper', 'Zoro', 'Sanji', 'Nami', 'Robin', 'Franky', 'Brook', 'Lebron James']
const Characters = ['Luffy', 'Lebron James'];
const queries = Characters.map((char) => {
        const cleaned = char.split(' ').join('+')
        const s = char !== 'Lebron James' ? `One+Piece+${cleaned}` : cleaned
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
            if (payload.value.data) return payload.value.data.images.original_still.url
            else return payload
        })

        for (const [i, source] of srcList.entries()) {
            results.push({
                src: source,
                name: Characters[i].name
            })
            if (source == "")
                throw new Error("Response not ok :(")
        }
    } catch(e) {
        console.log("Something went wrong: " + e)
    } finally {
        
    }
    console.log(results)
    return results
}

let hasFetched = false;

export default function CardContainer() {
    const [gifData, setGifData] = useState(null)

    function shuffleCards() {
        setGifData([...gifData].sort(() => Math.random < 0.5))
    }
    useEffect(() => {
        if (!hasFetched) {
            console.log("Fetching Data")
            setGifData(getGifData()) 
            hasFetched = true
            console.log("Data Fetched")
        }
    }, [])
    console.log(`gifData: ${gifData}`)
    return (
        <div className="card-container">
            {
                gifData ? gifData.map((data) => {
                    return <Card src={data.src} name={data.name} shuffleCards={shuffleCards} key={data.name}></Card>
                }) : <h1>FAH</h1>
            }
        </div>
    )
}