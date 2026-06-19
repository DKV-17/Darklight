import { useState } from "react";

function ProductPriceState() {
  const [price, setPrice] = useState(1000);

  return (
    <div>
      <h2>Product Price</h2>
      <h3>Price: ₹{price}</h3>

      <button onClick={() => setPrice(price - 200)}>
        Apply Discount
      </button>
    </div>
  );
}

export default ProductPriceState;