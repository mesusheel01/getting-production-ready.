import { useCallback, useState } from "react"
import { useFetchPost } from "../hooks/UseFetchPost"

export const Hero = () => {
    const [ans, setAns] = useState<number | null>(null)
    const { data, loading, error, fetchData } = useFetchPost()
    return (
        <div>
            <Book onClick={fetchData} ans={ans} />
        </div>
    )
}


const Book = ({ onClick, ans }: { onClick: () => void, ans: number | null }) => {
    return <div>
        <button onClick={onClick}>{}</button>
        {ans}
    </div>
}