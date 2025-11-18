import './App.css';
import PersonList from './components/PersonList';
import {BrowserRouter, NavLink, Route, Routes} from 'react-router-dom';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PersonList />} />
          <Route path="*" element={<h2>Page Not Found</h2>} />
        </Routes>
       </BrowserRouter> 
    </div>
  );
}

export default App;
