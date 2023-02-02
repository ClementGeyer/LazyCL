import './App.css';
import HomePage from './HomePage/HomePage';
import PaymentSuccess from './PaymentSuccess/PaymentSuccess';
import PaymentCancel from './PaymentCancel/PaymentCancel';
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {

  return (
    <div className="app">      
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage/>} />
          <Route path="/success" element={<PaymentSuccess />} />
          <Route path="/cancel" element={<PaymentCancel />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
