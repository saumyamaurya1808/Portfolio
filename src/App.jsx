import Footer from "./components/Footer";
import Navbar from "./components/Navbar";


import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Home from "./Pages/Home";
import Projects from "./Pages/Projects";



function App() {
  return (
    <>
      <Navbar/>
      <Home/>
      <About/>
      <Projects/>
      <Contact/>
      <Footer/>
      
    </>
  );
}

export default App;