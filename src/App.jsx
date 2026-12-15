import "./App.css";
import { useState, useEffect } from "react";
import ProductList from "./components/ProductList";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const url = "https://dummyjson.com/products";
        const answer = await fetch(url);
        if (!answer.ok) {
          throw new Error(answer.status);
        }
        const answerJson = await answer.json();
        setProducts(answerJson.products);
      } catch (e) {
        setError("error al cargar los productos ");
        console.error("error al cargar los productos ", e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);
  if (loading) {
    return <p>Cargando...</p>;
  }
  if (error) {
    return <p>Error al cargar los productos</p>;
  }
  return (
    <>
      <h1>Tienda React</h1>
      <ProductList products={products} />
    </>
  );
}

export default App;
