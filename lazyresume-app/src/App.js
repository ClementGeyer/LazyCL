import './App.css';
import Homepage from './Homepage/Homepage';
import Coverletterpage from './Coverletterpage/Coverletterpage';
import {BrowserRouter,Routes,Route} from "react-router-dom";

function App() {
  return (
    <div className="app">
      
      <BrowserRouter>
      <Routes>
        <Route exact path="/" element={<Homepage/>}/>
        <Route exact path="/coverletter" element={<Coverletterpage/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
