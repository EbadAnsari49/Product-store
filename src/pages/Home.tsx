import { useEffect, useState } from "react"
import ProductCard from "../components/ProductCard"
import Loader from "../components/Loader"
import type { Product } from "../types/Product"

type Props = {
  cart: Product[]
  setCart: React.Dispatch<React.SetStateAction<Product[]>>
}

function Home({ cart, setCart }: Props) {

  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })

  }, [])

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <Loader />

  return (
    <div>

      <input
        className="search"
        placeholder="Search product..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="container">

        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            cart={cart}
            setCart={setCart}
          />
        ))}

      </div>

    </div>
  )
}

export default Home