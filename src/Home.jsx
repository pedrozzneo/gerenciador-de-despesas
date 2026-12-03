import axios from "axios";
import { useEffect, useState } from "react"

export default function Home(){
    const [despesas, setDespesas] = useState([]);

    const [despesa, setDespesa] = useState({})
    const [despesaInputDescricao, setdespesaInputDescricao] = useState("");
    const [despesaInputData, setdespesaInputData] = useState("");
    const [despesaInputValor, setdespesaInputValor] = useState(0);
    const [despesaInputCategoria, setdespesaInputCategoria] = useState("");
    
    async function getDespesa(){
        axios.get('https://6b116a761d9340df4e96de2d.mockapi.io/despesa')
            .then( res => setDespesas(res.data) )
            .catch( err => console.log(err) );
    }

    useEffect(() => {
        getDespesa();
    }, [])

    useEffect(() => {
        console.log(despesa)
    }, [despesa])

    function createDespesa(){
        setDespesa({
            "data" : despesaInputData,
            "descricao" : despesaInputDescricao,
            "valor" : despesaInputValor,
            "categoria" : despesaInputCategoria,
        })

        axios.post('https://6b116a761d9340df4e96de2d.mockapi.io/despesa', despesa)
            .then(res => console.log(res))
            .catch(err => console.log(err))
    }

    return(
        <div>
            <label>
                descricao: 
                <input onChange={(e) => setdespesaInputDescricao(e.target.value)}></input>
            </label>
            <label>
                data: 
                <input onChange={(e) => setdespesaInputData(e.target.value)}></input>
            </label>
            <label>
                valor: 
                <input onChange={(e) => setdespesaInputValor(Number(e.target.value))}></input>
            </label>
            <label>
                categoria: 
                <input onChange={(e) => setdespesaInputCategoria(e.target.value)}></input>
            </label>

            <button onClick={() => createDespesa()}> incluir </button>
            
            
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
        </div>
    )
}