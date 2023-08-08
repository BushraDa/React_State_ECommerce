
function ProductTable(props) {

    
    const elements = props.data.map(element => {
                        return (
                            <tr key={element.Id}>
                                <th scope="row" >{element.Id}</th>
                                <td>{element.Name}</td>
                                <td>{element.Price}</td>
                                <td>{element.Description}</td>
                                <td>{props.getCategoryName(element.CategoryId)}</td>
                                <td><button className="btn btn-warning"
                                    onClick={() => props.update(element.Id)}>تعديل</button></td>
                                <td><button className="btn btn-danger"
                                    onClick={() => props.delete(element.Id)}>حذف</button></td>
                            </tr>
                        )
                    })
    return (
        <table className="table">
            <thead>
                <tr>
                    <th scope="col">#</th>
                    <th scope="col">Name</th>
                    <th scope="col">Price</th>
                    <th scope="col">Description</th>
                    <th scope="col">Category</th>
                    <th scope="col">#</th>
                    <th scope="col">#</th>
                </tr>
            </thead>
            <tbody>
                {elements}
            </tbody>
        </table>
    )
}

export default ProductTable