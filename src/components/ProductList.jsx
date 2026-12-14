import ProductCard from "./ProductCard";

function ProductList(props) {
  return (
    <>
      {props.products.map((product) => (
        <ProductCard
          key={product.id}
          title={product.title}
          price={product.price}
        />
      ))}
    </>
  );
}

export default ProductList;
