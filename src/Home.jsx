import axios from "axios";
import { useEffect, useState } from "react"
import { Link } from "react-router-dom";
import DespesasList from "./components/DespesasList";
import CategoriaFilter from "./components/CategoriaFilter";

export default function Home(){
    const [despesas, setDespesas] = useState([]);
    const categories = ['Tudo','Alimentação', 'Transporte'];
    const [categoria, setCategoria] = useState(categories[0])

    function getDespesa(){
        axios.get('https://6b116a761d9340df4e96de2d.mockapi.io/despesa')
            .then( res => setDespesas(res.data) )
            .catch( err => console.log(err) );
    }

    function deleteDespesa(id){
        axios.delete(`https://6b116a761d9340df4e96de2d.mockapi.io/despesa/${id}`)
            .then(setDespesas(prev => prev.filter(despesa => despesa.id != id)))
            .catch(err => console.log("error deleting " + err))
    }

    function getTotalDespesa(){
       return despesas? despesas.reduce((acc, despesa) => acc + Number(despesa.valor), 0) : 0
    }
    
    // forçar re-render para fazer novamente a filtragem por categoria atualizado
    useEffect(() => {}, [categoria])
    
    // forçar re-render para calcular total despesas e listar despesas atualizado
    useEffect(() => {
    }, [despesas])

    // carregar os dados de despesa ao abrir a página pela primeira vez
    useEffect(() => {
        getDespesa();
    }, [])

    return(
        <div>
            <Link to="/createdespesa">criar despesa</Link>
            <CategoriaFilter setCategoria = {setCategoria} categories = {categories}/>
            <label>total despesas: {getTotalDespesa()}</label>
            <DespesasList despesas = {despesas} categoria = {categoria} categories = {categories} deleteDespesa = {deleteDespesa} />
        </div>
    )
}