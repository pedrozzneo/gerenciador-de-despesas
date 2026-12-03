import { Link } from "react-router-dom"

export default function DespesasList(props){
    return(
        <div id="despesas" className="despesas">
                {props.despesas.filter(despesa => (props.categoria == props.categories[0] || despesa.categoria == props.categoria)).map(despesa => {
                    return <div id="despesa" className="despesa" key={despesa.id}> 
                                <h1 className="despesa-id"> {despesa.id}</h1>
                                <h1 className="despesa-data">{despesa.data}</h1>
                                <h1 className="despesa-descricao">{despesa.descricao}</h1>
                                <h1 className="despesa-valor">{despesa.valor}</h1>
                                <h1 className="despesa-categoria">{despesa.categoria}</h1>
                                <Link className="btn btn-secondary" to={`/despesas/${despesa.id}`}>visualizar</Link>
                                <button className="btn btn-danger" onClick= {() => props.deleteDespesa(despesa.id)} > delete </button>
                                <br></br>
                            </div>
                })}
        </div>
    )
}