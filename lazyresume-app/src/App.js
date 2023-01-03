import './App.css';
import HomePage from './HomePage/HomePage';
import PricingPage from './PricingPage/PricingPage';
import ContactPage from './ContactPage/ContactPage';
import Navigation from './Navigation/Navigation';
import GenerateLetter from './GenerateLetter/GenerateLetter';
import Footer from './Footer/Footer';
import PromotionStrip from './PromotionStrip/PromotionStrip';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import ReactDOM from 'react-dom'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faArrowRight, faLock } from '@fortawesome/free-solid-svg-icons'

function App() {

  library.add(faArrowRight)
  library.add(faLock)

  return (
    <div className="app"> 
      <BrowserRouter>
        <PromotionStrip />
        <Navigation />
        <Routes>
          <Route exact path="/" element={<HomePage/>} />
          <Route exact path="/pricing" element={<PricingPage/>} />
          <Route exact path="/contact" element={<ContactPage/>} />
          <Route exact path="/generate" element={<GenerateLetter/>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
