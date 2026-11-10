import { HomePage } from "./pages/home/Homepage";
import { Routes, Route } from 'react-router';
import { CheckoutPage } from "./pages/Checkout/CheckoutPage";
import { Orders } from "./pages/Orders/OrdersPage";
import { Tracking } from "./pages/TrackingPage";
import { useEffect, useState } from "react";
import axios from "axios";
function App() {
  const [cart, setCart] = useState([]);

  const loadCart =async () => {

    const response =await axios.get("/api/cart-items?expand=product");

    setCart(response.data);

  }
  useEffect(() => {

    loadCart();

  }, []);

  return (<>
    <Routes>
      <Route index element={<HomePage cart={cart} loadCart={loadCart} />} />
      <Route path="checkout" element={
        <CheckoutPage cart={cart} loadCart={loadCart} />} />
      <Route path="orders" element={
        <Orders cart={cart} />} />
      <Route path="tracking" element={
        <Tracking />} />

    </Routes>
  </>)
}

export default App
