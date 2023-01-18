import './App.css';
import HomePage from './HomePage/HomePage';
import AfterPaymentSuccess from './AfterPaymentModal/AfterPaymentSuccess';
import AfterPaymentCancel from './AfterPaymentCancel/AfterPaymentCancel';
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {

  return (
    <div className="app">      
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage/>} />
          <Route path="/success" element={<AfterPaymentSuccess />} />
          <Route path="/cancel" element={<AfterPaymentCancel />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
