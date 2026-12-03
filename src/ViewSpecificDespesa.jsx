import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom"

export default function ViewSpecificDespesa(){
    const [despesa, setDespesa] = useState(null)
    const params = useParams();
   
    useEffect(() =>{
        axios.get(`https://6b116a761d9340df4e96de2d.mockapi.io/despesa/${params.id}`)
        .then(despesa => {setDespesa(despesa.data)})
        .catch(err => console.log(err))
    }, [params.id])

    useEffect(() =>{}, [despesa])

    return(
        <div className="view">
            {despesa 
                ?
                    <div className="despesa">
                        <h1 className="despesa-id"> {despesa.id}</h1>
                        <h1 className="despesa-data">{despesa.data}</h1>
                        <h1 className="despesa-descricao">{despesa.descricao}</h1>
                        <h1 className="despesa-valor">{despesa.valor}</h1>
                        <h1 className="despesa-categoria">{despesa.categoria}</h1> 
                    </div>
                : 
                    console.log("nothing")
            }
            <Link className="btn btn-secondary" to="/">voltar ao início</Link>
        </div>
    )
}

            