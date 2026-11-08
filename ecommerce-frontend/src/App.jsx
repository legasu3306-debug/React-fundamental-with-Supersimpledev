import { HomePage } from "./pages/Homepage";
import { Routes, Route } from 'react-router';
import { CheckoutPage } from "./pages/CheckOutPage";
import { Orders } from "./pages/OrdersPage";
import { Tracking } from "./pages/TrackingPage";
function App() {


  return (<>
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="checkout" element={
        <CheckoutPage />} />
      <Route path="orders" element={
        <Orders />} />
      <Route path="tracking" element={
        <Tracking />} />

    </Routes>
  </>)
}

export default App
