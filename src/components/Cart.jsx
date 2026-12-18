function Cart(props) {
  return props.cart.length === 0 ? (
    <p>Your cart is empty</p>
  ) : (
    props.cart.map((item) => (
      <div className="Cart" key={item.id}>
        <h2>{item.title}</h2>
        <p>{item.quantity}</p>
        <p>${item.price.toFixed(2)}</p>
        <button onClick={() => props.onRemove(item.id)}>remove</button>
        <button onClick={() => props.onRest(item)}>-</button>
        <p className="total-carrito">
          total $
          {props.cart
            .reduce((sum, item) => sum + item.price * item.quantity, 0)
            .toFixed(2)}
        </p>
      </div>
    ))
  );
}

export default Cart;
