function ProductCard(props) {
  return (
    <div className="productCard">
      <img src={props.image} alt={props.title} />
      <h2>{props.title}</h2>
      <p>${props.price.toFixed(2)}</p>
      <button onClick={() => props.onAddToCart(props.product)}>
        Add to cart
      </button>
    </div>
  );
}

export default ProductCard;
