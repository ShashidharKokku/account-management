import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Welcome from './components/Welcome';
import Login from './components/Login';
import Signup from './components/Signup';
import Home from './components/Home'

import './App.css';

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Welcome />} />
      <Route path='/login' element={<Login />} />
      <Route path='/signup' element={<Signup />} />
      <Route path='/home' element={<Home />} />
    </Routes>
  </BrowserRouter>
)

export default App;
