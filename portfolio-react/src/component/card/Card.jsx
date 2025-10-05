import React from 'react';
import { Link } from 'react-router';

const Card = ({card}) => {
    return (
        <div>
             <div class="card bg-gray-800 w-96 shadow-sm text-white mx-auto">
  <figure>
    <img
      src={card.logo}
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title text-[#EF6351] text-xl primary">{card.title}</h2>
    <p>{card.description}</p>
    <div class="">
      <Link to={`/logo/${card.id}`}>
        <button className="w-full py-2 rounded-md bg-[#EF6351] text-white primary font-bold mt-4">VIEW</button>
      </Link>
    </div>
  </div>
</div>
        </div>
    );
};

export default Card;