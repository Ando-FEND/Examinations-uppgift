import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Countries from './pages/Countries.jsx';
import Collection from './pages/Collection.jsx';
import Quiz from './pages/Quiz.jsx';
import Leaderboard from './pages/Leaderboard.jsx';
import CountryDetails from './pages/CountryDetails.jsx';
import Navbar from './components/NavBar.jsx';
import './styles/index.css';
function App() {
  return (
    <div className="main-content">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/countries" element={<Countries />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/countries/:countryName" element={<CountryDetails />} />
        </Routes>
        <Navbar />
      </BrowserRouter>
    </div>
  );
}

export default App;