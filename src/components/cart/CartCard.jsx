import Button from "../ui/Button";
import Price from "../ui/Price";

function CartCard({ product, onRemove }) {
  const thumbnail = [].concat(product.image ?? [])[0];

  return (
    <div className="grid grid-cols-[5rem_1fr] items-start gap-x-4 gap-y-3 py-4 sm:grid-cols-[5rem_1fr_auto] sm:items-center">
      {thumbnail ? (
        <img src={thumbnail} alt="" className="size-20 rounded-md bg-photo object-contain p-1" />
      ) : (
        <div className="size-20 rounded-md bg-photo" />
      )}
      <div>
        <h2 className="font-medium text-ink">{product.name}</h2>
        <Price value={product.price} className="mt-1 block text-xl text-ink" />
      </div>
      <Button
        variant="danger"
        size="md"
        className="col-start-2 justify-self-start sm:col-start-auto"
        onClick={onRemove}
      >
        Remove from cart
      </Button>
    </div>
  );
}

export default CartCard;
