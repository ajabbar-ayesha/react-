import React from "react";

function Card({name}){
    return(
        <div className="card">
            <img
               src="https://via.placeholder.com/150"
               alt="Profile"
               className="card-img"
            />
            <h2 className="card-name">{name}</h2>

            <p className="card-desc">
                  Frontend developer who loves React and clean UI design.
            </p>
            <button className="card-btn">Follow</button>
        </div>
    );
}

export default Card;