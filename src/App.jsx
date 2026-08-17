import Navbar from "./components/sections/Navbar.jsx";
import Hero from "./components/sections/Hero.jsx";
import About from "./components/sections/About.jsx";
import Skills from "./components/sections/Skills.jsx";
import Projects from "./components/sections/Projects.jsx";
import Contact from "./components/sections/Contact.jsx";
import Footer from "./components/sections/Footer.jsx";
import { BrowserRouter } from "react-router-dom";

export default function App() {
  return <main><Navbar /><Hero /><About /><Skills /><Projects /><Contact /><Footer /></main>;
}
