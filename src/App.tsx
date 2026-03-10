import { useState } from "react"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import type { Product } from "./types/Product"

function App() {

  const [cart, setCart] = useState<Product[]>([])

  return (
    <>
      <Navbar cartCount={cart.length} />
      <Home cart={cart} setCart={setCart} />
    </>
  )
}

export default App