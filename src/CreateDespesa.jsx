import axios from "axios";
import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

export default function CreateDespesa(){
    const [despesa, setDespesa] = useState({})
    const [despesaInputDescricao, setdespesaInputDescricao] = useState("");
    const [despesaInputData, setdespesaInputData] = useState("");
    const [despesaInputValor, setdespesaInputValor] = useState(0);
    const [despesaInputCategoria, setdespesaInputCategoria] = useState("");

    useEffect(() => {
        axios.post('https://6b116a761d9340df4e96de2d.mockapi.io/despesa', despesa)
            .catch(err => console.log(err))
    }, [despesa])
    
    async function createDespesa(){
        setDespesa({
            "data" : despesaInputData,
            "descricao" : despesaInputDescricao,
            "valor" : despesaInputValor,
            "categoria" : despesaInputCategoria,
        })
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

            <Link onClick={() => createDespesa()} to="/"> incluir </Link>
        </div>
    )
}