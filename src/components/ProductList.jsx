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
          image={product.thumbnail}
        />
      ))}
    </div>
  );
}

export default ProductList;
