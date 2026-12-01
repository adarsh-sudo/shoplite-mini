import { Link } from "react-router"
import { buttonClass } from "../../components/ui/buttonStyles"
import ProductList from "../../components/product/ProductList"

function Home() {
  return (
    <div className="page-container pt-6">
      <section className="rounded-lg bg-support px-6 py-10 sm:px-12 sm:py-12">
        <h1 className="max-w-2xl font-display text-display font-bold tracking-display text-balance text-ink">
          Welcome to ShopLite
        </h1>
        <p className="mt-4 max-w-lg text-lg text-ink">Simple shopping, great products.</p>
        <Link to="/products" className={buttonClass("primary", "lg", "mt-8")}>
          Shop now
        </Link>
      </section>

      <section className="mt-12">
        <h2 className="mb-6 font-display text-2xl font-bold tracking-display text-ink">Featured products</h2>
        <ProductList />
      </section>
    </div>
  )
}

export default Home
