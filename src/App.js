import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './User/Home';
import Loader from './User/Loader';
import Header from './User/Header';
import Home1 from './User/Home1';
import Grid from './User/Movie/Grid';
import Footer from './User/Footer';
import List from './User/Movie/List';
import Details from './User/Movie/Details';
import Details2 from './User/Movie/Details2';
import Ticket_plan from './User/Movie/Ticket_plan';
import Seat_plan from './User/Movie/Seat_plan';
import Checkout from './User/Movie/Checkout';
import Food from './User/Movie/Food';
import Events from './User/Event/Events';
import Events_details from './User/Event/Events_details';
import Specker from './User/Event/Specker';
import Ticket from './User/Event/Ticket';
import Event_Checkout from './User/Event/Event_Checkout';
import Sports from './User/Sport/Sports';
import Sports_Details from './User/Sport/Sports_Details';
import Sports_Ticket from './User/Sport/Sports_Ticket';
import Sports_Checkout from './User/Sport/Sports_Checkout';
import Aboutus from './User/Pages/Aboutus';
import App_Download from './User/Pages/App_download';
import Signup from './User/Pages/Signup';
import Signin from './User/Pages/Signin';
import Error from './User/Pages/Error';
import Blog from './User/Blog/Blog';
import Single from './User/Blog/Single';
import DashBoard from './Admin/Dashboard';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={< Home/>}></Route>
        <Route path="/Home" element={< Home/>}></Route>
        <Route path="/Home1" element={< Home1/>}></Route>
        <Route path="/Loader" element={< Loader/>}></Route>
        <Route path="/Header" element={< Header/>}></Route>
        <Route path="/Grid" element={< Grid/>}></Route>
        <Route path="/Footer" element={< Footer/>}></Route>
        <Route path="/List" element={<List/>}></Route>
        <Route path="/Details" element={<Details/>}></Route>
        <Route path="/Details2" element={<Details2/>}></Route>
        <Route path="/Ticket_plan" element={<Ticket_plan/>}></Route>
        <Route path="/Seat_plan" element={<Seat_plan/>}></Route>
        <Route path="/Checkout" element={<Checkout/>}></Route>
        <Route path="/Food" element={<Food/>}></Route>
        <Route path="/Events" element={<Events/>}></Route>
        <Route path="/Events_details" element={<Events_details/>}></Route>
        <Route path="/Specker" element={<Specker/>}></Route>
        <Route path="/Signup" element={<Signup/>}></Route>
        <Route path="/Signin" element={<Signin/>}></Route>
        <Route path="/Ticket" element={<Ticket/>}></Route>
        <Route path="/Event_Checkout" element={<Event_Checkout/>}></Route>
        <Route path="/Sports" element={<Sports/>}></Route>
        <Route path="/Sports_details" element={<Sports_Details/>}></Route>
        <Route path="/Sports_Ticket" element={<Sports_Ticket/>}></Route>
        <Route path="/Sports_Checkout" element={<Sports_Checkout/>}></Route>
        <Route path="/Aboutus" element={<Aboutus/>}></Route>
        <Route path="/App_Download" element={<App_Download/>}></Route>
        <Route path="/Error" element={<Error/>}></Route>
        <Route path="/Blog" element={<Blog/>}></Route>
        <Route path="/Single" element={<Single/>}></Route>
        <Route path="/Admin" element={<DashBoard/>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
