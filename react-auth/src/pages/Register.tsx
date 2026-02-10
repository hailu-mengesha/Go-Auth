import React, { useState, SyntheticEvent } from "react";
import { Navigate } from "react-router-dom";

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [navigate, setNavigate] = useState(false);

const submit = async (e: SyntheticEvent) =>  {
        e.preventDefault();
        await fetch('http://localhost:4000/api/register',{
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        //const content = await response.json();
       //console.log(content);
        setNavigate(true);
    }
    if (navigate){
        return <Navigate to = "/login"/>;
    }
   
    return (
        <div>
            <main className="form-signin w-100 m-auto"> 
                <form onSubmit={submit}> 
                <h1 className="h3 mb-3 fw-normal">Please Register</h1> 
                
                    <input type="name" className="form-control" id="floatingInput" placeholder="name"  name="text1"
                        onChange={e => setName(e.target.value)}
                    /> 
                    <label></label>
                
                    <input type="email" className="form-control" id="floatingInput" placeholder="email" name="text12"
                        onChange={e => setEmail(e.target.value)}
                    /> 
               
                    <label></label>
                    <input type="password" className="form-control" id="floatingPassword" placeholder="password" name="text3"
                        onChange={e => setPassword(e.target.value)}
                    /> 

                    <button className="btn btn-primary w-100 py-2" type="submit">Submit</button> 
                </form> 
            </main>
        </div>
    );    
};

export default Register;

