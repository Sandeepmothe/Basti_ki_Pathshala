import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import NavBar from "./components/NavBar";
import Footer from "./components/footer";
import VolunteerForm from "./components/VolunteerForm";
import AboutUs from "./components/AboutUs";

function App() {

  

  return (
      <Router>
        <div>
          <NavBar/>
          <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage/>}/>
            <Route path="/volunteer" element={<VolunteerForm/>}/>
            <Route path="/about" element={<AboutUs/>}/>
          </Routes>
          </main>
          <Footer/>
        </div>
      </Router>
  )
}

export default App
