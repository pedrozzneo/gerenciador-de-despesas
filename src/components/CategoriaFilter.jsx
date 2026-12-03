export default function CategoriaFilter(props){
    return(
        <div className="filter">
            <label>
                filtrar categoria
                <select onChange={(e) => props.setCategoria(e.target.value)}>
                    {props.categories.map(category => {
                        return <option value={category} key={category}>{category}</option>
                    })}
                </select>
            </label>
        </div>
    )
}