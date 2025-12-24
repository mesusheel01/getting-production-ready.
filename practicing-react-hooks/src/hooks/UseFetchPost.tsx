import { useCallback, useState } from "react"


export const useFetchPost = () => {

    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const fetchData = useCallback(async () => {
        try {
            setLoading(true)
            setTimeout(() => {
                console.log("ho gye 5 seconds")
            }, 5000);
            const response = await fetch('https://jsonplaceholder.typicode.com/posts')
            const data = await response.json()
            setData(data)
            console.log(data)
            setLoading(false)
        } catch (error) {
            setError(error as any)
            setLoading(false)
        }
    }, [])

    return { data, loading, error, fetchData }
}       