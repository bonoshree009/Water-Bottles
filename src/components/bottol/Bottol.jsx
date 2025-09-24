import React, { use } from 'react';
import Singlebottol from '../singlebottol/singleBottol';
import './bottol.css'


const Bottol = ({bottolfetch}) => {
    const allbottols = use (bottolfetch)
    console.log(allbottols)
    return (
        <div>
            
           <div className='outer-cart'> { 
            allbottols.map(bottol => <Singlebottol  bottol={bottol} key={bottol.id}></Singlebottol> )
            } </div>
           
        </div>
    );
};

export default Bottol;