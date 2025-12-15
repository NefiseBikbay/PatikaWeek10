function ProductCard({ product, quantity, balance, onBuy, onSell }) {
  return (
    <div className="card">
      <img src={product.img} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="price">${product.price.toLocaleString("en-US")}</p>

      <div className="actions">
        <button disabled={quantity === 0} onClick={() => onSell(product)}>
          Sat
        </button>
        <span>{quantity}</span>
        <button
          disabled={balance < product.price}
          onClick={() => onBuy(product)}
        >
          Satın Al
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
