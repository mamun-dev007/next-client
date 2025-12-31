import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import React from 'react';


export async function generateMetadata({ params }){
  const {id} = await params;
 
  
  const res = await fetch(` https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`)
  const {details = {} } = await  res.json()
 
  return {
    title: details.title,
    description: details.description,
  }
}


const getSingleFood = async (id)=>{
    const res = await fetch(` https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`);
    const data =await res.json();
return data.details;
}



const SingleFood = async ({params}) => {
    const {id} = await params;
    const food = await getSingleFood(id);



    
    if(!food.title){
      
      redirect("/food")

      //  <h2>Food not found</h2>
    }

   return (
    <div className="max-w-7xl mx-auto p-6">
      <Image
        src={food.foodImg}
        alt={food.title}
        height={400}
        width={400}
        className="w-full h-80 object-cover rounded mb-6"
      />

      <h1 className="text-3xl font-bold mb-2">{food.title}</h1>
      <p className="text-gray-600 mb-1">
        Category: {food.category}
      </p>
      <p className="text-gray-600 mb-3">
        Area: {food.area}
      </p>

      <p className="text-xl font-semibold text-green-600">
        ৳ {food.price}
      </p>
      <div className='mx-auto flex gap-5'>
        <button className='border w-full py-2 bg-red-500  '>
        <Link
        href={food.video}
        target="_blank"
      >
        Watch Recipe Video ▶
      </Link>
      </button>
        <button className='border w-full py-2 bg-blue-500'>
        <Link href={`#`}>
             Add to card
        </Link>
           
        </button>
      </div>

      
    </div>
  );
};

export default SingleFood;