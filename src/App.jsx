import "./App.css";
import { useState, useEffect } from "react";
import ProductList from "./components/ProductList";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [text, setText] = useState("");
  const [category, setCategory] = useState("all");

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
    return <p>Charging...</p>;
  }
  if (error) {
    return <p>Error loading products</p>;
  }
  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === "all" || category === product.category;
    const matchesTitle = product.title
      .toLowerCase()
      .includes(text.toLowerCase().trim());
    return matchesCategory && matchesTitle;
  });

  const categories = [
    ...new Set(
      products.map((product) => {
        return product.category;
      }),
    ),
  ];

  return (
    <>
      <h1>Tienda React</h1>
      <input
        type="search"
        aria-label="Search product"
        placeholder="Search product"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <select
        aria-label="Search products"
        value={category}
        onChange={(e) => {
          setCategory(e.target.value);
        }}
      >
        <option value="all">All categories</option>
        {categories.map((cat) => {
          return (
            <option key={cat} value={cat}>
              {cat}
            </option>
          );
        })}
      </select>
      {filteredProducts.length === 0 ? (
        <p>No products founds</p>
      ) : (
        <ProductList products={filteredProducts} />
      )}
    </>
  );
}

export default App;
