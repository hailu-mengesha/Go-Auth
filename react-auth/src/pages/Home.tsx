import React, {useState, useEffect } from "react";

const Home = (props: {name : string}) => {
    
    return (
        <div>
             {props.name ? `Hi ${props.name}` : "You are not logged in"}
        </div>
    );    
};

export default Home;

