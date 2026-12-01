import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services  from "./pages/Services";
import Vinayaga from "./pages/Vinayaga";
import Event1 from "./pages/Event1";
import Pagenotfound from "./pages/Pagenotfound";
import Pooja from "./pages/Pooja";
import Donation from "./pages/Donation";
import './App.css'
import './login/Appp.css'
import Appp from "./login/Appp";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/service" element={<Services />} />
          <Route path="/pooja" element={<Pooja />} />
          <Route path="/vinayaga" element={<Vinayaga />} />
          <Route path="/event1" element={<Event1 />} />
          <Route path="*" element={<Pagenotfound />} />
          <Route path="/donation" element={<Donation />} />
          <Route path="/appp" element={<Appp />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
