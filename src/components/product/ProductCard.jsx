import { Link } from 'react-router';
import ImageStrip from '../ui/ImageStrip';
import Price from '../ui/Price';

function ProductCard({ product }) {
  const images = [].concat(product.image ?? []);


  return (
    // Prices sit at the bottom of the tile, so they line up across a row even
    // when one name wraps to two lines
    <Link to={`/products/${product.id}`} className="group flex h-full flex-col rounded-md">
      <ImageStrip images={images} alt={product.name} className="aspect-square" />
      <h2 className="mt-3 line-clamp-2 font-medium leading-snug text-ink group-hover:text-brand group-hover:underline group-hover:underline-offset-4">
        {product.name}
      </h2>

      <Price value={product.price} className="mt-auto block pt-1 text-xl text-ink" />

      {product.stock > 0 && <p className="mt-1 text-sm text-ink-soft">Only {product.stock} left</p>}
      {product.stock === 0 && <p className="mt-1 text-sm font-medium text-danger">Out of stock</p>}
    </Link>
  );
}

export default ProductCard;
