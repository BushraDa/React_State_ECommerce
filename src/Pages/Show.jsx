import { useState } from "react"

function Show(props) {

    const [level, setLevel] = useState("category");
    const [currentProducts, setCurrentProducts] = useState([])

    async function getProductData(id){
        const data = props.AllProducts.filter(item => item.CategoryId == id)
        setCurrentProducts(data)
    }

    function moveToProducts(id) {
        setLevel("product")
        getProductData(id)
    }

    function backToCatLevel(){
        setLevel("category")
    }

    const data = level == "category" ? props.AllCategories : currentProducts
    const elements = data.map(item => {
        return (
                <div className="col-md-4 text-center" key={item.Id}>
                    <div className="card m-3">
                        <div className="card-body">
                            <p className="card-text">{item.Name} {level == "product" && '- $' + item.Price}</p>
                            {level == "category" && <button className="btn btn-primary"
                                onClick={() => moveToProducts(item.Id)}
                                type="button">See Products</button>}
                            {level == "product" && 
                                <button className={'btn ' + (props.checkItem(item.Id) ? 'btn-danger' : 'btn-primary')}
                                onClick={() => props.addCart(item, props.checkItem(item.Id)? "delete" : "add")}
                                type="button">{props.checkItem(item.Id) ? "Remove from Cart": "Add to Cart"}</button>}
                        </div>
                    </div>
                </div>
            )
    })

    return (
        <div className='mt-3 row'>
            <div className="row justify-content-between mb-3">
            <h3 className="col-auto">Our Shop</h3>
            {
                level == "product" && <button className="col-auto btn btn-primary" 
                    onClick={backToCatLevel}>Back To Categories</button>
            }
            </div>
            {
                elements.length == 0 ? <p>No Items Found.</p> : elements
            }
        </div>
    )
}

export default Show