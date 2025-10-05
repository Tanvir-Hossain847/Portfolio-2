import { Star } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import {useParams } from 'react-router';

const LogoCom = () => {
    const [logos, setlogos] = useState([])

   
const {id} = useParams()
const conid = parseInt(id)
console.log(conid);


    useEffect(() =>{
        fetch('/data.json')
        .then(res => res.json())
        .then(data => {setlogos(data)}
        )
    },[])

    const singleLogo = logos.find(logo => logo.id === conid)
    console.log(singleLogo);
    

    return (
        <div className='w-3/4 mx-auto flex gap-20 my-20'>
            <div className="">
                <img className='w-200' src={singleLogo?.logo} alt="" />
            </div>
            <div className="w-100">
                <h1 className='text-3xl text-[#EF6351] primary'>{singleLogo?.title}</h1>
                <p className='primary font-bold mt-5'>DESCRIPTION</p>
                <p className='primary text-gray-500'>{singleLogo?.description}</p>
                <h3 className='primary font-bold mt-5 mb-1.5'>RATING</h3>
                <h3 className='flex gap-5 text-[#EF6351]'>
                    <div class="rating">
  <input type="radio" name="rating-4" class="mask mask-star-2 bg-[#EF6351]" aria-label="1 star" />
  <input type="radio" name="rating-4" class="mask mask-star-2 bg-[#EF6351]" aria-label="2 star" />
  <input type="radio" name="rating-4" class="mask mask-star-2 bg-[#EF6351]" aria-label="3 star" />
  <input type="radio" name="rating-4" class="mask mask-star-2 bg-[#EF6351]" aria-label="4 star" />
  <input type="radio" name="rating-4" class="mask mask-star-2 bg-[#EF6351]" aria-label="5 star" />
</div>
</h3>
                <h3 className='primary font-bold mt-5 mb-1.5'>DETAILS</h3>
                <p className='primary text-gray-500'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum</p>
            </div>
        </div>
    );
};

export default LogoCom;