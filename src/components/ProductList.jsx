import ProductCard from "./ProductCard";

function ProductList(props) {
  return (
    <div className="productList">
      {props.products.map((product) => (
        <ProductCard
          key={product.id}
          title={product.title}
          price={product.price}
          image={product.thumbnail}
          onAddToCart={props.onAddToCart}
          product={product}
        />
      ))}
    </div>
  );
}

export default ProductList;
