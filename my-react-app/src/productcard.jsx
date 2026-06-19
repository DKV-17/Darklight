function ProductCard({ image, name, price, category }) {
  return (
    <div>
      <img src={image} alt={name} width="150" />
      <h2>{name}</h2>
      <p>Price: ₹{price}</p>
      <p>Category: {category}</p>
    </div>
  );
}

export default ProductCard;