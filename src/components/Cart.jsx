function Cart(props) {
  return props.cart.length === 0 ? (
    <p>Your cart is empty</p>
  ) : (
    props.cart.map((item) => (
      <div className="Cart" key={item.id}>
        <h2>{item.title}</h2>
        <p>{item.quantity}</p>
        <p>{item.price.toFixed(2)}</p>
        <button onClick={() => props.onRemove(item.id)}>remove</button>
      </div>
    ))
  );
}

export default Cart;
