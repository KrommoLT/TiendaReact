import ProductCard from "./ProductCard";
import "../App.css";

function ProductList(props) {
  return (
    <div className="productList">
      {props.products.map((product) => (
        <ProductCard
          key={product.id}
          title={product.title}
          price={product.price}
        />
      ))}
    </div>
  );
}

export default ProductList;
