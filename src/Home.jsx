import { useState } from "react"

export default function Home(){
    const [despesas, setDespesas] = useState([]);

    async function getDespesa(){
        fetch("https://6b116a761d9340df4e96de2d.mockapi.io/despesa")
            .then(res => {
                if(!res.ok){
                    throw new Error("error")
                }
                return res.json()
            })
            .then(data => {
                setDespesas(data)
                console.log(despesas)
            })
            .catch(error => {
                console.log(error)
            })
    }
    
    return(
        <div>
            <div id="despesas">
                {despesas.map(despesa => {
                    return <div id="despesa" key={despesa.id}> 
                                <h1>{despesa.data}</h1>
                                <h1>{despesa.descricao}</h1>
                                <h1>{despesa.valor}</h1>
                                <h1>{despesa.categoria}</h1>
                                <br></br>
                            </div>
                })}
            </div>
            <button onClick={getDespesa}>clickme</button>
        </div>
    )
}