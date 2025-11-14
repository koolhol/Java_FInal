

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import StockManagementPage from './pages/StockManagementPage.jsx'; 


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StockManagementPage />} /> 
      </Routes>
    </Router>
  );
}

export default App;