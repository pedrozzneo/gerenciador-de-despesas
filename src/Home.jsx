import axios from "axios";
import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

export default function Home(){
    const [despesas, setDespesas] = useState([]);
    const categories = ['Tudo','Alimentação', 'Transporte'];
    const [categoria, setCategoria] = useState(categories[0])
    

    function getDespesa(){
        axios.get('https://6b116a761d9340df4e96de2d.mockapi.io/despesa')
            .then( res => setDespesas(res.data) )
            .catch( err => console.log(err) );
    }

    // forçar re-render para fazer novamente a filtragem por categoria atualizado
    useEffect(() => {}, [categoria])
    
    // forçar re-render para listar despesas atualizado
    useEffect(() => {}, [despesas])

    // carregar os dados de despesa ao abrir a página pela primeira vez
    useEffect(() => {
        getDespesa();
    }, [])


    function deleteDespesa(id){
        axios.delete(`https://6b116a761d9340df4e96de2d.mockapi.io/despesa/${id}`)
            .then(setDespesas(prev => prev.filter(despesa => despesa.id != id)))
            .catch(err => console.log("error deleting " + err))
    }

    return(
        <div>
            <Link to="/createdespesa">criar despesa</Link>
            <br></br>
            <label>
                filtrar categoria
                <select onChange={(e) => setCategoria(e.target.value)}>
                    {categories.map(category => {
                        return <option value={category} key={category}>{category}</option>
                    })}
                </select>
            </label>
            <div id="despesas">
                {despesas.filter(despesa => (categoria == categories[0] || despesa.categoria == categoria)).map(despesa => {
                    return <div id="despesa" key={despesa.id}> 
                                <h1> {despesa.id}</h1>
                                <h1>{despesa.data}</h1>
                                <h1>{despesa.descricao}</h1>
                                <h1>{despesa.valor}</h1>
                                <h1>{despesa.categoria}</h1>
                                <button onClick= {() => deleteDespesa(despesa.id)} > delete </button>
                                <br></br>
                            </div>
                })}
            </div>
        </div>
    )
}