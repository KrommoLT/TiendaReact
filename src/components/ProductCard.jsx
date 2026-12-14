function ProductCard(props) {
  return (
    <div>
      <img src={props.image} alt={props.title} />
      <h2>{props.title}</h2>
      <p>{props.price}</p>
    </div>
  );
}

export default ProductCard;
