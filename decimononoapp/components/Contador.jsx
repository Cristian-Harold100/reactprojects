import React,{ useState} from "react"

function Contador () {
    const [contador, setContador] = useState(0)

    const incrementar = () => {
        setContador (Contador + 1)
    }
    const decrementar = () => {
        setContador (Contador - 1)
    }
    return (
        <>
        <p> teste</p>
        <button type="button" onClick = {incrementar}>Incrementar</button>
        <button type="button" onClick = {decrementar}>Decrementar</button>
        </>
    )
}

export default Contador