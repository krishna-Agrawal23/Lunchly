import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import AddRestaurant from "./components/admin/AddRestaurant";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AddMenu from "./components/admin/AddMenu";
import ManageOrder from "./components/admin/ManageOrder";
import ManageMenus from "./components/adminpage/ManageMenus";
import ManageRestaurants from "./components/adminpage/ManageRestaurants";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/admin/add-restaurant" element={<AddRestaurant />} />
        <Route path="/admin/add-menu/:restaurantId" element={<AddMenu />} />
        <Route path="/admin/manage-orders" element={<ManageOrder />} />
        {/* 2. Add these missing routes to fix the blank screen */}
        <Route path="/admin/manage-restaurants" element={<ManageRestaurants />} />
        <Route path="/admin/manage-menus" element={<ManageMenus />} />
        
        {/* 3. Fallback route if accessed from the Navbar without a restaurant ID */}
        <Route path="/admin/add-menu" element={<ManageMenus />} />
        
        <Route path="/admin/add-menu/:restaurantId" element={<AddMenu />} />
        <Route path="/admin/manage-orders" element={<ManageOrder />} />
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  );
};

export default App;
