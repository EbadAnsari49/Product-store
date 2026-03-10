import { motion } from "framer-motion"
import type { Product } from "../types/Product"

type Props = {
  product: Product
  cart: Product[]
  setCart: React.Dispatch<React.SetStateAction<Product[]>>
}

function ProductCard({ product, cart, setCart }: Props) {

  const addToCart = () => {
    setCart([...cart, product])
  }

  const removeFromCart = () => {
    setCart(cart.filter((p) => p.id !== product.id))
  }

  const inCart = cart.find((p) => p.id === product.id)

  return (
    <motion.div
      className="card"
      whileHover={{
        rotateY: 10,
        rotateX: 10,
        scale: 1.05
      }}
      transition={{ type: "spring", stiffness: 200 }}
    >
      <img src={product.image} />

      <h4>{product.title}</h4>

      <p>${product.price}</p>

      {inCart ? (
        <button className="remove" onClick={removeFromCart}>
          Remove
        </button>
      ) : (
        <button onClick={addToCart}>
          Add To Cart
        </button>
      )}
    </motion.div>
  )
}

export default ProductCard