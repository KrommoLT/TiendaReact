import "./App.css";
import ProductList from "./components/ProductList";
import products from "./data/Products";

function App() {
  return (
    <>
      <h1>Tienda React</h1>
      <ProductList products={products} />
    </>
  );
}
export default App;
