import Button from '../ui/Button';
import Price from '../ui/Price';
import { useCart } from '../../context/useCart';
import { useRef } from 'react';

function ProductDetailCard({ product }) {
  const { addToCart } = useCart();
  const reviewRef = useRef(null);

  const addToCartHandler = () => {
    addToCart(product);
  }

  const scrollToReviews = () => {
    reviewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const hasReviews = product.reviews?.length > 0


  return (
    <div>
      <h1 className="font-display text-3xl font-bold tracking-display text-balance text-ink">{product.name}</h1>
      {
        hasReviews && (
          <button
            type="button"
            className="mt-2 inline-flex min-h-11 items-center text-brand underline underline-offset-4 hover:text-brand-hover"
            onClick={scrollToReviews}
          >
            See {product.reviews.length} reviews
          </button>
        )
      }

      <p className="mt-4">
        <Price
          value={product.price}
          className="inline-block rounded-md bg-accent px-4 py-3 text-3xl text-on-accent"
        />
      </p>

      {product.stock > 0 && <p className="mt-4 text-ink-soft">Only {product.stock} left</p>}
      {product.stock === 0 && <p className="mt-4 font-medium text-danger">Out of stock</p>}

      {product.stock > 0 && (
        <Button
          variant="primary"
          size="lg"
          className="mt-6 w-full sm:w-auto"
          onClick={addToCartHandler}
        >
          Add to cart
        </Button>
      )}
      {product.stock === 0 && (
        <Button variant="secondary" size="lg" className="mt-6 w-full sm:w-auto" disabled>
          Add to cart
        </Button>
      )}

      {
        hasReviews && (
          <div ref={reviewRef} className='mt-12 scroll-mt-24 border-t pt-6'>
            <h2 className="font-display text-xl font-bold tracking-display text-ink">Reviews</h2>
            <ul className="mt-2 divide-y">
              {
                product.reviews.map((review) => {
                  return (
                    <li key={`${review.reviewerEmail}-${review.date}`} className="py-4">
                      <p className="font-bold text-ink">{review.reviewerName}</p>
                      <p className="text-sm text-ink-soft">Rating: {review.rating} / 5</p>
                      <p className="mt-2 max-w-prose text-ink">{review.comment}</p>
                    </li>
                  )
                })
              }
            </ul>
          </div>
        )
      }

    </div>
  );
}

export default ProductDetailCard;
