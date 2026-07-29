import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // Quotes lagaye
import Createpost from './pages/Createpost';
import Feed from './pages/Feed';

const App = () => {
  return (
    <div>
      <Router>
        <Routes>
      
          <Route path="/createpost" element={<Createpost/>} />
          <Route path="/feed" element={<Feed/>} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
