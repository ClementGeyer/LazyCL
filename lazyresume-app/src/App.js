import './App.css';
import HomePage from './HomePage/HomePage';
import PromotionStrip from './PromotionStrip/PromotionStrip';
import { library } from '@fortawesome/fontawesome-svg-core'
import { faArrowRight, faLock } from '@fortawesome/free-solid-svg-icons'

function App() {

  library.add(faArrowRight)
  library.add(faLock)

  return (
    <div className="app"> 
        <PromotionStrip />
        <HomePage/>
    </div>
  );
}

export default App;
