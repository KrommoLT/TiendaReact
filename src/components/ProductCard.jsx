function ProductCard(props) {
  return (
    <div className="productCard">
      <img src={props.image} alt={props.title} />
      <h2>{props.title}</h2>
      <p>${props.price.toFixed(2)}</p>
    </div>
  );
}

export default ProductCard;
