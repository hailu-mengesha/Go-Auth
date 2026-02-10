/*import React from 'react';
import './App.css';
import Login from './pages/Login';
import Nav from './components/Nav';
import { BrowserRouter,Routes, Route} from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Nav />
          <Routes>
                  <main className="form-signin w-100 m-auto">
                      <Route path="/" element={<Home/>}/>
                      <Route path="/login" element={<Login/>}/>
                      <Route path="/register" element={<Register/>}/>
                  </main> 
          </Routes>
      </BrowserRouter>
        
    </div>
  );
}

export default App;*/
import React, {useState, useEffect } from 'react';
import './App.css';
import Login from './pages/Login';
import Nav from './components/Nav';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';

function App() {
  const [name, setName] = useState("");
      
    useEffect(() =>{
        (
            async() => {
                const response = await fetch("http://localhost:4000/api/user", {
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",      
                });
                const content = await response.json();
                setName(content.name);

            })();
    },[]);
  return (
    <div className="App">
      <BrowserRouter>
        <Nav name={name} setName={setName} />
        <main className="form-signin w-100 m-auto">
          <Routes>
            <Route path="/" element={<Home name={name}/>} />
            <Route path="/login" element={<Login setName={setName}/>} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;
