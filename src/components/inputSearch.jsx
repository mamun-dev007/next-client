"use client";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

const InputSearch = () => {

    const router = useRouter();
    const params = useSearchParams();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const  value = form.search.value;

    const newParams =new URLSearchParams(params.toString());
    newParams.set("search", value);
    router.push(`?${newParams.toString()}`);

  };
  return (
    <div>
      <form onSubmit={handleSubmit} className="py-5 flex gap-5" action="">
        <input
        name="search"
          className="py-3 border px-3 rounded w-7/12"
          type="text "
          placeholder="Enter food name"
        />
        <button className="border px-3 rounded w-2/12">Search</button>
      </form>
    </div>
  );
};

export default InputSearch;
