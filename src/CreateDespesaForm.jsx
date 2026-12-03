import axios from "axios";
import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom";

export default function CreateDespesaForm(){
    const [despesa, setDespesa] = useState(null)
    const [despesaInputDescricao, setdespesaInputDescricao] = useState("");
    const [despesaInputData, setdespesaInputData] = useState("");
    const [despesaInputValor, setdespesaInputValor] = useState(0);
    const categories = ["Alimentação", "Transporte", "Aluguel", "Vestuário", "Diversos"];
    const [despesaInputCategoria, setdespesaInputCategoria] = useState("Alimentação");

    const navigate = useNavigate();
    
    useEffect(() => {
        if(!despesa){
            return;
        }
        axios.post('https://6b116a761d9340df4e96de2d.mockapi.io/despesa', despesa)
        .then(() => navigate("/"))
        .catch(err => console.log(err))
    }, [despesa, navigate])
    
    async function createDespesa(){
        setDespesa({
            "data" : despesaInputData,
            "descricao" : despesaInputDescricao,
            "valor" : despesaInputValor,
            "categoria" : despesaInputCategoria,
        })
    }

    return(
        <form className="form" onSubmit = {(e) => e.preventDefault()}>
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

            <button className="btn btn-primary" onClick={() => createDespesa()}> incluir </button>
            <Link className="btn btn-secondary" to="/">voltar ao início</Link>
        </form>
    )
}