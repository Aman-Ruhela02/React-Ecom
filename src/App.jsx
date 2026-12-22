import { Route, Routes } from "react-router-dom"
import BtmHeader from "./components/BtmHeader"
import TopHeader from "./components/TopHeader"
import Home from "./pages/Home"
import ProductDetails from "./pages/ProductDetails"
import Cart from "./pages/Cart"
import SearchResults from "./pages/SearchResults"


const App = () => {
  return (
    <>
  <header>
    <TopHeader/>
    <BtmHeader/>
  </header>

<Routes>
  <Route path="/" element={<Home/>} />
  <Route path="/products/:id" element={<ProductDetails/>} />
  <Route path="/cart" element={<Cart/>} />
  <Route path="/search" element={<SearchResults/>}/>
</Routes>
  
    </>
  )
}

export default App
