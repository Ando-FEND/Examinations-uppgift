import { Link } from "react-router-dom";
import { useState } from "react";
import '../styles/navbar.css';

const Navbar = () => {



    return (
        
        <nav className="navbar">


                <Link className="navbar-link" to="/" onClick={() => window.scrollTo({top:0, behavior: 'smooth'})}><i className="fa-solid fa-house"></i></Link>
                <Link className="navbar-link" to="/countries" onClick={() => window.scrollTo({top:0, behavior: 'smooth'})}><i className="fa-regular fa-map"></i></Link>
                <Link className="navbar-link" to="/collection" onClick={() => window.scrollTo({top:0, behavior: 'smooth'})}><i className="fa-regular fa-bookmark"></i></Link>
                <Link className="navbar-link" to="/quiz" onClick={() => window.scrollTo({top:0, behavior: 'smooth'})}><i className="fa-regular fa-question"></i></Link>
        </nav>   
    );
};

export default Navbar;