import { HomePage } from "./pages/Homepage";
import { Routes, Route } from 'react-router';
import { CheckoutPage } from "./pages/CheckOutPage";
import { Orders } from "./pages/OrdersPage";
function App() {


  return (<>
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="checkout" element={
        <CheckoutPage />} />
      <Route path="orders" element={
        <Orders />} />

    </Routes>
  </>)
}

export default App
