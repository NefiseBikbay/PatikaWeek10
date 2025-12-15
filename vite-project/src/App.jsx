import { useState } from "react";
import ProductCard from "./components/ProductCard";
import Summary from "./components/Summary";
import { products, INITIAL_BALANCE } from "./data/products";
import "./App.css";

function App() {
  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [itemsOwned, setItemsOwned] = useState({});

  const buyItem = (product) => {
    if (balance < product.price) return;
    setBalance((prev) => prev - product.price);
    setItemsOwned((prev) => ({
      ...prev,
      [product.id]: (prev[product.id] || 0) + 1,
    }));
  };

  const sellItem = (product) => {
    if (!itemsOwned[product.id]) return;
    setBalance((prev) => prev + product.price);
    setItemsOwned((prev) => {
      const copy = { ...prev };
      copy[product.id] -= 1;
      if (copy[product.id] === 0) delete copy[product.id];
      return copy;
    });
  };

  return (
    <div>
      <header className="header">
        <h1>100 Milyar $ Harca!</h1>
        <div className="balance">${balance.toLocaleString("en-US")}</div>
      </header>

      <main className="container">
        <div className="grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              quantity={itemsOwned[product.id] || 0}
              balance={balance}
              onBuy={buyItem}
              onSell={sellItem}
            />
          ))}
        </div>
        <Summary itemsOwned={itemsOwned} />
      </main>
    </div>
  );
}

export default App;
