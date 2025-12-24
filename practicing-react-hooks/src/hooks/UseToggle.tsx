import { useState } from "react"

export const useToggle = (initialValue:boolean) => {
    const [value, setValue] = useState<boolean>(initialValue)
    const toggle = ()=>{
        setValue((prev: boolean) => !prev)
    }
    const setOn = ()=>{
        setValue(true)
    }
    const setOff = ()=>{
        setValue(false)
    }
    

    return {value, toggle, setOn, setOff}
}