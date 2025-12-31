"use client";

import Link from "next/link";
import FoodCardButton from "../buttons/FoodCardButton";
import Image from "next/image";

const FoodList = ({ food }) => {

  const {foodImg,category, price,title, id } = food;
  return (
    <div>
          <div
            className=" border border-blue-300 rounded-lg shadow hover:shadow-lg transition p-4"
          >
          
            {/* <img
              src={foodImg}
              alt={category}
              className="w-full h-40 object-cover rounded mb-3"
            /> */}
            <Image height={300} width={150} src={foodImg}
              alt={category}
              className="w-full h-40 object-cover rounded mb-3"></Image>

            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="text-gray-600 text-sm mt-1">
              {category}
            </p>

            <p className="mt-2 font-bold text-green-600">
              ৳ {price}
            </p>
            <div className="flex gap-5 justify-between ">
            <FoodCardButton food={food}></FoodCardButton>
            <Link href={`/food/${id}`} className="border px-5 py-1 w-full rounded ">View Details</Link>
            </div>
          </div>
          
    </div>
  );
};

export default FoodList;
