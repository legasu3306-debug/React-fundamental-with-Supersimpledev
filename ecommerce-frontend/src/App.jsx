import { HomePage } from "./pages/home/Homepage";
import { Routes, Route } from 'react-router';
import { CheckoutPage } from "./pages/Checkout/CheckoutPage";
import { Orders } from "./pages/Orders/OrdersPage";
import { Tracking } from "./pages/TrackingPage";
import { useEffect, useState } from "react";
import axios from "axios";
function App() {
  const [cart, setCart] = useState([]);
  useEffect(() => {
    axios.get("/api/cart-items?expand=product").then((response) => {
      setCart(response.data);
    });

  }, []);

  return (<>
    <Routes>
      <Route index element={<HomePage cart={cart} />} />
      <Route path="checkout" element={
        <CheckoutPage cart={cart} />} />
      <Route path="orders" element={
        <Orders cart={cart} />} />
      <Route path="tracking" element={
        <Tracking />} />

    </Routes>
  </>)
}

export default App
