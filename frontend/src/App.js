import ProductList from './Components/ProductList';
import './App.css';
import './index.css';
import Dashboard from './Components/Dashboard';
import Login from './Components/Login';
import Users from './Components/Users';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import AddItem from './Components/AddItem';
import AddSupplier from './Components/AddSupplier';
import EditItem from './Components/EditItem';
import Supplier from './Components/Supplier';
import EditSupplier from './Components/EditSupplier';
import RegisterUser from './Components/RegisterUser';
import Outofstock from './Components/OutofStock';
import LowStock from './Components/Lowstock';
import InventoryValue from './Components/InventoryValue';
import EditUser from './Components/EditUser';
import Navbar from './Components/Navbar';

import ResetPassword from './Components/ResetPassword';
function AppContent() {

  const location = useLocation();
   const showNavbar = location.pathname !== "/" && location.pathname !== "/reset-password";

  return (
    <div className="App">

       {showNavbar && <Navbar />}

      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/products' element={<ProductList />} />
        <Route path='/users' element={<Users />} />
        <Route path='/addproduct' element={<AddItem />} />
        <Route path='/addsuppliers' element={<AddSupplier />} />
        <Route path='/editproduct/:id' element={<EditItem />} />
        <Route path='/suppliers' element={<Supplier />} />
        <Route path='/editsupplier/:id' element={<EditSupplier />} />
        <Route path='/registeruser' element={<RegisterUser />} />
        <Route path='/outofstock' element={<Outofstock />} />
        <Route path='/lowstock' element={<LowStock />} />
        <Route path='/inventory' element={<InventoryValue />} />
        <Route path='/edituser/:id' element={<EditUser />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Routes>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;