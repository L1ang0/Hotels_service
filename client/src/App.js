import './App.css';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';

import MainPage from './pages/MainPage/MainPage';

import AdministrationPage from './pages/AdministrationPage/AdministrationPage';
import AccountPage from './pages/AccountPage/AccountPage';
import RoomsPage from './pages/RoomsPage/RoomsPage';
import RequestsPage from "./pages/RequestsPage/RequestsPage";
import OrdersPage from './pages/OrdersPage/OrdersPage';

function App() {
  return (
    <Router>
      <div className='app_wrapper'>
        <Header />
        <Routes>
          <Route path='/' element={<MainPage />} />

          <Route path='/administration' element={<AdministrationPage />} />

          <Route path='/account' element={<AccountPage />} />
          <Route path='/rooms' element={<RoomsPage />} />
          <Route path='/requests' element={<RequestsPage />} />
          <Route path='/orders' element={<OrdersPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
