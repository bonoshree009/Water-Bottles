import React, { use, useState } from 'react';
import Singlebottol from '../singlebottol/singleBottol';
import './bottol.css'


const Bottol = ({bottolfetch}) => {
    const allbottols = use (bottolfetch)
    const [cart,setcart] = useState ([])

      const handleButton = (bottol)=>{
         console.log("yes i am clicked",bottol)
         const newcart =[...cart ,bottol]
         setcart(newcart)
      }
    //console.log(allbottols)
    return (
        <div>
            <h1>total purches :{cart.length}</h1>
           <div className='outer-cart'> { 
            allbottols.map(bottol => <Singlebottol  bottol={bottol} key={bottol.id} handleButton={handleButton}></Singlebottol> )
            } </div>
           
        </div>
    );
};

export default Bottol;