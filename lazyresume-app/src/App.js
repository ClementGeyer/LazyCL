import './App.css';
import HomePage from './HomePage/HomePage';
import PricingPage from './PricingPage/PricingPage';
import ContactPage from './ContactPage/ContactPage';
import Navigation from './Navigation/Navigation';
import Footer from './Footer/Footer';
import PromotionStrip from './PromotionStrip/PromotionStrip';
import {BrowserRouter,Routes,Route} from "react-router-dom";

function App() {
  return (
    <div className="app">
      
      <BrowserRouter>
        <PromotionStrip />
        <Navigation />
        <Routes>
          <Route exact path="/" element={<HomePage/>} />
          <Route exact path="/pricing" element={<PricingPage/>} />
          <Route exact path="/contact" element={<ContactPage/>} />
        </Routes>
        {/* <Footer/> */}
      </BrowserRouter>
    </div>
  );
}

export default App;
