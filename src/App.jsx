import "./App.css";
import { useState, useEffect } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [text, setText] = useState("");
  const [category, setCategory] = useState("all");
  const [cart, setCart] = useState([]);

  const initialValue = 0;
  const counter = cart.reduce(
    (accumulator, item) => accumulator + item.quantity,
    initialValue,
  );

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
    return <p>Loading...</p>;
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

  function addToCart(product) {
    if (cart.some((item) => product.id === item.id)) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
      return;
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  function removeFromCart(id) {
    setCart(
      cart.filter((item) => {
        return item.id !== id;
      }),
    );
  }

  return (
    <>
      <h1>Tienda React</h1>
      <h2> Cart {counter}</h2>
      <Cart cart={cart} onRemove={removeFromCart} />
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
        <p>No products found</p>
      ) : (
        <ProductList products={filteredProducts} onAddToCart={addToCart} />
      )}
    </>
  );
}

export default App;
