import { useState } from "react";
import AddProduct from "../Components/AddProduct";
import ProductTable from "../Components/ProductTable";

function Products(props) {

  const [OneItem, setOneItem] = useState({
    Id: 1,
    Name: "",
    Price: 0,
    Description: "",
    CategoryId: 0,
  });
  const [btnState, setBtnState] = useState("إضافة");
  const [maxId, setMaxId] = useState(getItemCount());

  function getItemCount(){
    console.log(props.AllData)
    if(props.AllData.length == 0)
      return 1
    else
      return Math.max(...props.AllData.map(o => o.Id)) + 1
  }

  function changeForm(event) {
    const {name, value} = event.target
    setOneItem(prevOneItem => ({
      ...prevOneItem,
      [name]: value
    }))
  }
  
  function handleUpdate(id) {
    var item = props.AllData.find(item => item.Id == id)
    setOneItem(item)
    setBtnState("تعديل")
  }

  async function handleDelete(id) {
    var filtered = props.AllData.filter(item => item.Id != id)
    props.setAllData(filtered)
  }

  async function resetForm() {
    setBtnState('إضافة')
    setOneItem({
    Id: 1,
    Name: "",
    Price: 0,
    Description: "",
    CategoryId: 0
  })
  }

  async function submitForm(event) {
    event.preventDefault()
    if (btnState == "إضافة")
      {
        setMaxId(prev => prev + 1)
        props.setAllData(prevData => ([
          ...prevData,
          {
            ...OneItem,
            Id: maxId
          }
        ]))
      }
    else
      {
        var filtered = props.AllData.filter(item => item.Id != OneItem.Id)
        props.setAllData(([
          ...filtered,
          OneItem
        ]))
        resetForm()
      }
  }

  function getCategoryName(id){
    const item = props.categories.find(item => item.Id == id)
    return item.Name
  }

  return (
    <div className='mt-3'>
      <h3 className="mb-3">Products</h3>
      
      <AddProduct handleForm={changeForm}
        handleSubmit={submitForm}
        btnText={btnState}
        categories={props.categories}
        data={OneItem}></AddProduct>
      <ProductTable update={handleUpdate}
        delete={handleDelete}
        getCategoryName={getCategoryName} 
        data={props.AllData}></ProductTable>
    </div>
  )
}

export default Products
