import { Link } from "react-router";
import { useCart } from "../context/CartContext";

function Header() {
  const { totalItems } = useCart();

  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <h1 className="text-xl font-medium text-neutral-900">rose.store</h1>
          <nav className="flex items-center gap-6">
            <Link to="/" className="text-neutral-600">
              Shop
            </Link>
            <Link to="/cart" className="text-neutral-600">
              Cart{" "}
            </Link>
            {totalItems > 0 && <span>{totalItems}</span>}
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
