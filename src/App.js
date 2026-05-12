import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBarComponent from './components/NavBarComponent';
import AboutUsComponent from './components/AboutUsComponent';
import AddProductComponent from './components/AddProductComponent';
import GetProductComponent from './components/GetProductComponent';
import MakepaymentComponent from './components/MakepaymentComponent';
import SignIncomponent from './components/SignIncomponent';
import SignUpComponent from './components/SignUpComponent';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import HomeComponent from './components/home component';


function App() {
  return (
    <Router>
      <NavBarComponent />
      <Routes>
        <Route path="/" element={<HomeComponent />} />
        <Route path="/home" element={<GetProductComponent />} />
        <Route path="/signup" element={<SignUpComponent />} />
        <Route path="/signin" element={<SignIncomponent />} />
        <Route path="/addproduct" element={<AddProductComponent />} />
        <Route path="/aboutus" element={<AboutUsComponent />} />
        <Route path="/makepayment" element={<MakepaymentComponent />} />

      </Routes>
    </Router>
  );
}

export default App;
