import './App.css'
import Landing from './pages/Landing';
import Header from './components/Header';
import Footer from './components/Footer';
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


