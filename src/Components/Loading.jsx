import { useEffect, useState } from "react"

export default function Loading() {
    const [loadDots, setLoadDots] = useState("");
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (loadDots == "...")
                setLoadDots("")
            else
                setLoadDots(loadDots + ".")
        }, 500)
        return () => clearTimeout(timeoutId);
    }, [loadDots])
    return (
        <p className="loading">{loadDots}</p>
    )
}