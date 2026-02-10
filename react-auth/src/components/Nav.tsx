import React from "react";
import { Link } from "react-router-dom";
const Nav = (props: {name : string, setName: (name: string) => void}) => {
    const logout = async () => {
        await fetch("http://localhost:4000/api/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
    });
    props.setName('');
}

    let menu;

    if (props.name === '') {
        menu= (
             <ul className="navbar-nav ms-auto mb-2 mb-md-0">
                <li className="nav-item">
                    <Link  to="/login" className="nav-link active" aria-current="page">Login</Link> 
                </li>
                <li className="nav-item"> 
                    <Link to="/register"  className="nav-link">Register</Link>
                </li>
            </ul> 
        )
    } else {
          menu= (
             <ul className="navbar-nav ms-auto mb-2 mb-md-0">
                <li className="nav-item">
                    <Link  to="/login" className="nav-link active" aria-current="page" onClick={logout}>Logout</Link> 
                </li>
            </ul> 
        )
    }
    return (
        <nav className="navbar navbar-expand-md navbar-dark bg-dark mb-4"> 
            <div className="container-fluid"> 
                <Link to="/" className="navbar-brand" >Home</Link> 
                 {menu}   {/* ✅ render the menu here */}
                    <div > 
                        {props.name}
                    </div>           
            </div> 
        </nav>
        
    );
};

export default Nav;

