export default function Home(){
    //data, descricao,valor, categoria
    const despesas = [
        {
            "id" : 1,
            "data" : "03/12/2026",
            "descricao" : "compras do mes kkkk",
            "valor" : 1000,
            "categoria" : "alimentação"
        },
        {
            "id" : 2,
            "data" : "02/12/2026",
            "descricao" : "gasosa pro corsinha",
            "valor" : 200,
            "categoria" : "transporte"
        },
        {
            "id" : 3,
            "data" : "01/12/2026",
            "descricao" : "tem q pagar as contas",
            "valor" : 800,
            "categoria" : "aluguel"
        }
    ]
    
    return(
        <div id="despesas">
            {despesas.map(despesa => {
                return <div id="despesa"> 
                            <h1>{despesa.data}</h1>
                            <h1>{despesa.descricao}</h1>
                            <h1>{despesa.valor}</h1>
                            <h1>{despesa.categoria}</h1>
                            <br></br>
                        </div>
            })}
        </div>
    )
}