import Category from './Pages/Category';
import Navbar from './Components/Navbar';
import Products from './Pages/Products';
import Show from './Pages/Show';
import Cart from './Pages/Cart';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useState } from 'react'

function App() {

  const [AllCatData, setAllCatData] = useState([]);
  const [AllProdData, setAllProdData] = useState([]);
  const [cart, setCart] = useState([])

  function addToCart(item, method) {
    if (method == "add")
      setCart(prevCart => (
        [...prevCart, item]
      ))
    else
    {
      const index = cart.indexOf(item);  
      const newData = [...cart]
      newData.splice(index, 1);
      setCart(newData)
    }
  }

  function checkIfExist(id) {
    var item = cart.find(item => item.Id == id)
    if (item != null) return true
    else return false
  }

  return (
    <div className="App">
      <BrowserRouter>
        <Navbar itemsCount={cart.length}></Navbar>
        <div className='container'>
            <Routes>
              <Route path='/Category' element={<Category AllData={AllCatData} setAllData={setAllCatData} />}></Route>
              <Route path='/Product' element={<Products categories={AllCatData}
                AllData={AllProdData} setAllData={setAllProdData} />}></Route>
              <Route path='/' element={<Show addCart={addToCart} checkItem={checkIfExist} 
                AllCategories={AllCatData} AllProducts={AllProdData}/>}></Route>
              <Route path='/Cart' element={<Cart data={cart} addCart={addToCart} />}></Route>
            </Routes>
          </div>
        </BrowserRouter>
    </div>
  )
}

export default App
