"use client";
import { CardContext } from "@/context/CardProvider";
import React, { use, useState } from "react";

const FoodCardButton = ({ food }) => {
  const [inCard, setInCard] = useState();
  const { addToCard } = use(CardContext);

  const handleAddToCard = () => {
    addToCard(food);
    setInCard(true);
  };
  return (
    <button
      onClick={handleAddToCard}
      disabled={inCard}
      className="border px-5 py-1 w-full rounded bg-blue-400 disabled:bg-gray-400"
    >
      {inCard ? "Added " : "Add To Card"}
    </button>
  );
};

export default FoodCardButton;
