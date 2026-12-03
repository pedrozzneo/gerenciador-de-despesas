export default function TotalDespesas(props){
    function getTotalDespesa(){
        return props.despesas.filter(despesa => (props.categoria == props.categories[0] || despesa.categoria == props.categoria)).reduce((acc, despesa) => acc + Number(despesa.valor), 0)
    }

    return(
        <label>total despesas: {getTotalDespesa()}</label>
    )
}
