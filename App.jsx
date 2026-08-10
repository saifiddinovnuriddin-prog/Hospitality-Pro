import React from 'react';
import { Routes, Route } from "react-router-dom"; 
import Header from './components/Header';
import Footer from './components/Footer';
import Main from './components/Main';
import Onas from './pages/Onas';
import Uslugi from './pages/Uslugi';
import Projects from './pages/Projects';
import Kontakts from './pages/Kontakts';
import Team from "./pages/Team";
import Sport from "./pages/Sport";
import AdminPanel from './pages/Admin';
import FloatingButtons from "./components/FloatingButtons";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/onas" element={<Onas />} />
        <Route path="/uslugi" element={<Uslugi />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/kontakts" element={<Kontakts />} />
        <Route path="/team" element={<Team />} />
        <Route path="/sport" element={<Sport />} />
        <Route path="/adminpanel" element={<AdminPanel />} />                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             
      </Routes>

      <Footer />
      <FloatingButtons />
    </>
  );
}

export default App;