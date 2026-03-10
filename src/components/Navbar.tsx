import { FaShoppingCart } from "react-icons/fa"

type Props = {
  cartCount: number
}

function Navbar({ cartCount }: Props) {
  return (
    <nav className="navbar">
      <h2>🛒 Product Store</h2>

      <div className="cart">
        <FaShoppingCart size={22} />
        <span>{cartCount}</span>
      </div>
    </nav>
  )
}

export default Navbar