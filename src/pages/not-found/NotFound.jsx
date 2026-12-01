import { Link } from "react-router"
import { buttonClass } from "../../components/ui/buttonStyles"

function NotFound() {
  return (
    <section className="page-container py-16 text-center">
      <h1 className="font-display text-display font-bold tracking-display text-brand">404</h1>
      <p className="mt-2 text-xl font-bold text-ink">Page not found</p>
      <p className="mt-2 text-ink-soft">
        Sorry, the page you are looking for doesn't exist.
      </p>
      <Link to="/" className={buttonClass("primary", "lg", "mt-8")}>
        Back to home
      </Link>
    </section>
  )
}

export default NotFound
