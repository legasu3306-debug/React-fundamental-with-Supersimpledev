import { HomePage } from "./pages/Homepage";
import { Routes, Route } from 'react-router';

function App() {


  return (<>
    <Routes>
      <Route index element={<HomePage /> } />
      <Route path="checkout" element={<div>dive is working</div>} />

    </Routes>
  </>)
}

export default App
