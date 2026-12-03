import { Link } from "react-router-dom"

export default function DespesasList(props){
    return(
        <div id="despesas">
                {props.despesas.filter(despesa => (props.categoria == props.categories[0] || despesa.categoria == props.categoria)).map(despesa => {
                    return <div id="despesa" key={despesa.id}> 
                                <h1> {despesa.id}</h1>
                                <h1>{despesa.data}</h1>
                                <h1>{despesa.descricao}</h1>
                                <h1>{despesa.valor}</h1>
                                <h1>{despesa.categoria}</h1>
                                <Link to={`/despesas/${despesa.id}`}>visualizar</Link>
                                <button onClick= {() => props.deleteDespesa(despesa.id)} > delete </button>
                                <br></br>
                            </div>
                })}
        </div>
    )
}