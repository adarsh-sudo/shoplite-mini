import { NavLink } from "react-router";
import { useCart } from "../../context/useCart";
import { CartIcon, TagIcon } from "../ui/icons";
import ThemeToggle from "./ThemeToggle";

const baseLink =
  "inline-flex min-h-11 items-center rounded-sm px-3 font-medium transition-colors duration-120 ease-out";

// Current page: underline + full-strength text, so it isn't signalled by colour
// alone. The weight stays constant so the links don't shift between routes.
const activeUnderline = "underline decoration-2 decoration-brand underline-offset-8";

const linkClass = ({ isActive }) =>
  `${baseLink} ${isActive ? `text-ink ${activeUnderline}` : "text-ink-soft hover:text-ink"}`;

// The cart link also holds the count badge, so only its label is underlined
const cartLinkClass = ({ isActive }) =>
  `${baseLink} gap-2 ${isActive ? "text-ink" : "text-ink-soft hover:text-ink"}`;

function Header() {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b bg-surface">
      {/* Phone: wordmark + cart on row one, links on row two. Wider: one row. */}
      <div className="page-container grid grid-cols-[1fr_auto] items-center gap-x-4 sm:grid-cols-[auto_1fr_auto]">
        <NavLink
          to="/"
          end
          className="col-start-1 row-start-1 inline-flex min-h-12 items-center gap-2 rounded-sm font-display text-xl font-bold tracking-display text-ink"
        >
          <TagIcon className="size-6 text-brand" />
          ShopLite
        </NavLink>

        <nav
          aria-label="Main"
          className="col-span-2 row-start-2 -mx-3 sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:mx-0"
        >
          <ul className="flex items-center gap-1">
            <li>
              <NavLink to="/products" end className={linkClass}>
                Products
              </NavLink>
            </li>
            <li>
              <NavLink to="/category-list" end className={linkClass}>
                Category
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" end className={linkClass}>
                About us
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="col-start-2 row-start-1 flex items-center gap-1 sm:col-start-3">
          <ThemeToggle />
          <NavLink to="/cart" end className={cartLinkClass}>
            {({ isActive }) => (
              <>
                <CartIcon />
                <span className={isActive ? activeUnderline : undefined}>Cart</span>
                {itemCount > 0 && (
                  <>
                    {/* key restarts the pop each time the count changes */}
                    <span
                      key={itemCount}
                      className="inline-flex min-w-6 animate-pop items-center justify-center rounded-full bg-accent px-2 text-sm font-bold text-on-accent"
                    >
                      {itemCount}
                    </span>
                    <span className="sr-only"> items in cart</span>
                  </>
                )}
              </>
            )}
          </NavLink>
        </div>
      </div>
    </header>
  );
}

export default Header;
