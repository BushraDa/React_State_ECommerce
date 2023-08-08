

function Cart(props) {

    const elements = props.data.map(item => {
        return (
                <div className="col-md-4" key={item.Id}>
                    <div className="card text-center">
                        <div className="card-body">
                            <p className="card-text">{item.Name}</p>
                            <button className="btn btn-danger"
                                onClick={() => props.addCart(item, "delete")}
                                type="button">Remove from Cart</button>
                        </div>
                    </div>
                </div>
            )
    })
    return (
        <div className='mt-3 row'>
            <h3 className="mb-3">Cart</h3>
            {
                elements.length == 0 ? <p>No Items Added To Cart</p> : elements
            }
        </div>
    )
}

export default Cart