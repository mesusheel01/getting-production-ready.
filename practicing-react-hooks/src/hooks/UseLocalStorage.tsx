import { useEffect, useState } from "react"

export const useLocalStorage = (key: string, initialValue:string)=>{

    const [storedValue, setStoredValue] = useState(()=>{
        const item = localStorage.getItem(key)
        return item? JSON.parse(item): initialValue
    })

    useEffect(()=>{
        try {
            localStorage.setItem(key, JSON.stringify(storedValue))
        } catch (error) {
            console.log(error)
        }
    }, [storedValue])

    return [storedValue, setStoredValue] as const

}