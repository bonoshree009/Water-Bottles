import React from 'react';
import './singlebottol.css'

const Singlebottol = ({bottol ,handleButton}) => {
    return (
        <div className='cart'>
            <img src={bottol.img} alt="" />
              <h4>Name :{bottol.name}</h4>
              <h4>price :{bottol.price} stock: {bottol.stock}</h4>
              <button onClick={() => handleButton(bottol)}>Buy Now</button>
        </div>
    );
};

export default Singlebottol;