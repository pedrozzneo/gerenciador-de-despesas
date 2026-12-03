import axios from "axios";
import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

export default function CreateDespesa(){
    const [despesa, setDespesa] = useState(null)
    const [despesaInputDescricao, setdespesaInputDescricao] = useState("");
    const [despesaInputData, setdespesaInputData] = useState("");
    const [despesaInputValor, setdespesaInputValor] = useState(0);
    const categories = ["Alimentação", "Transporte", "outro"];
    const [despesaInputCategoria, setdespesaInputCategoria] = useState("Alimentação");

    useEffect(() => {
        if(!despesa){
            return;
        }
        console.log(despesa.categoria)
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
                <select onChange={(e) => setdespesaInputCategoria(e.target.value)}>
                    {categories.map(category => {
                        return <option value={category} key={category}>{category}</option>
                    })}
                </select>
            </label>

            <Link onClick={() => createDespesa()} to="/"> incluir </Link>
        </div>
    )
}