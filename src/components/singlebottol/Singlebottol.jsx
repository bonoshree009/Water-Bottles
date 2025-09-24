import React from 'react';
import './singlebottol.css'

const Singlebottol = ({bottol}) => {
    return (
        <div className='cart'>
            <img src={bottol.img} alt="" />
              <h4>Name :{bottol.name}</h4>
              <h4>price :{bottol.price}</h4>
        </div>
    );
};

export default Singlebottol;