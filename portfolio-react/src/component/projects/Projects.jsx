import React, { useEffect, useState } from 'react';
import Card from '../card/Card';

const Projects = () => {
    const [cards, setCards] = useState([]);


         useEffect(() => {
            fetch("/data.json")
            .then(res => res.json())
            .then(data => setCards(data))
        },[]);

      

    return (

        <div className='w-3/4 mx-auto py-16 grid '>
            <h3 className='text-white font-bold primary py-3 text-lg'>PR0JECTS</h3>
            <div className='flex justify-between'>
           {
              cards.map(card => <Card card={card}></Card>)
           }
           </div>
           <div className="text-center mt-15">
            <button className='text-white py-2 px-10 hover:px-32 transition-all duration-700 hover:bg-white hover:text-[#EF6351] hover:scale-[1.06] rounded-md bg-[#EF6351] primary font-bold'>VIEW ALL</button>
           </div>
        </div>
    );
};

export default Projects;