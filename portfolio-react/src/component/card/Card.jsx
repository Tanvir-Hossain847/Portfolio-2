import React from 'react';

const Card = ({card}) => {
    return (
        <div>
             <div class="card bg-gray-800 w-96 shadow-sm text-white">
  <figure>
    <img
      src={card.logo}
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title text-[#EF6351] text-xl primary">{card.title}</h2>
    <p>{card.description}</p>
    <div class="card-actions justify-end">
      <button class="w-full py-2 rounded-md bg-[#EF6351] text-white primary font-bold mt-4">VIEW</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Card;