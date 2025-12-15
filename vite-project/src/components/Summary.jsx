import { products } from "../data/products";

function Summary({ itemsOwned }) {
  const entries = Object.entries(itemsOwned);
  if (entries.length === 0) return null;

  let total = 0;

  return (
    <div className="summary">
      <h2>Satın Alma Özeti</h2>
      {entries.map(([id, qty]) => {
        const product = products.find((p) => p.id === Number(id));
        const cost = product.price * qty;
        total += cost;
        return (
          <div key={id} className="summary-item">
            <span>
              {product.name} {qty} adet
            </span>
            <span>${cost.toLocaleString("en-US")}</span>
          </div>
        );
      })}
      <div className="summary-total">
        Toplam: ${total.toLocaleString("en-US")}
      </div>
    </div>
  );
}

export default Summary;
