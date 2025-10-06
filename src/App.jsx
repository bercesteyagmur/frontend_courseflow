import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import { BrowserRouter } from 'react-router-dom'

import Landing from './pages/Landing';
import Header from './components/Header';
import Footer from './components/Footer';
/*
install react-router-dom packae
npm install react-router-dom
for vite 7, we need Node >=20.19.0 veya 22.12.0
to controll the node version write:
node -v
then Import the BrowserRouter and Router components
*/

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/"element={<Landing />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;

/*
When the application first runs, React always starts from App.jsx.
to learn more about routing, visit:
https://www.w3schools.com/react/react_router.asp
*/
