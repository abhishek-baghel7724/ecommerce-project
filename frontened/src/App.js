import React, { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    image: ""
  });

  const getProducts = () => {
    fetch("http://localhost:5000/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  };

  useEffect(() => {
    getProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addProduct = () => {
    fetch("http://localhost:5000/add-product", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    }).then(() => {
      alert("Product Added");
      setForm({ name: "", price: "", image: "" });
      getProducts();
    });
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
  };

  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <div style={{ fontFamily: "Arial", background: "#f5f5f5", padding: "20px" }}>
      
      <h1 style={{ textAlign: "center" }}>🛒 E-Commerce Store</h1>

      {/* FORM */}
      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        width: "300px",
        margin: "20px auto"
      }}>
        <h3>Add Product</h3>

        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="price" placeholder="Price" value={form.price} onChange={handleChange} />
        <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} />

        <button onClick={addProduct}>Add Product</button>
      </div>

      {/* PRODUCTS */}
      <h2>Products</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.map((p, i) => (
          <div key={i} style={{
            background: "white",
            padding: "10px",
            width: "200px",
            borderRadius: "10px"
          }}>
            <img src={p.image} width="100%" alt="" />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>

      {/* CART */}
      <h2 style={{ marginTop: "40px" }}>🛍 Cart</h2>
      <div style={{ background: "white", padding: "20px", borderRadius: "10px" }}>
        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          cart.map((item, i) => (
            <div key={i}>
              {item.name} - ₹{item.price}
              <button onClick={() => removeFromCart(i)}> ❌ </button>
            </div>
          ))
        )}

        <hr />
        <h3>Total: ₹{total}</h3>
      </div>

    </div>
  );
}

export default App;