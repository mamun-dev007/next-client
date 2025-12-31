"use client";

import {  useRouter } from "next/navigation";
import React from "react";

const names = [
  {
    name: "Aisha",
    meaning: "Alive and well; wife of the Prophet Muhammad (PBUH)",
  },
  {
    name: "Aisha",
    meaning: "Alive and well; wife of the Prophet Muhammad (PBUH)",
  },
  {
    name: "Fatima",
    meaning: "One who abstains; daughter of the Prophet Muhammad (PBUH)",
  },
  { name: "Maryam", meaning: "Beloved or exalted; mother of Prophet Isa (AS)" },
  {
    name: "Khadija",
    meaning: "Premature child; first wife of the Prophet Muhammad (PBUH)",
  },
  {
    name: "Zainab",
    meaning: "Fragrant flower; daughter of the Prophet Muhammad (PBUH)",
  },
  { name: "Noor", meaning: "Light; divine guidance" },
  { name: "Inaya", meaning: "Care and protection" },
  {
    name: "Hoorain",
    meaning: "Beautiful eyes; referring to the houris of Paradise",
  },
  { name: "Aaliyah", meaning: "High and exalted" },
  { name: "Yasmin", meaning: "Jasmine flower; beauty and fragrance" },
  { name: "Amira", meaning: "Princess or leader" },
  { name: "Jannah", meaning: "Paradise" },
  { name: "Sumayyah", meaning: "High above; first female martyr in Islam" },
  { name: "Zara", meaning: "Blooming flower or radiance" },
  { name: "Safa", meaning: "Purity or clarity" },
];

const Banner = () => {
  const router = useRouter()
  const handleBtn = () => {
    const password = prompt("enter your password");
    if (password == "1234") {
      console.log(router);
      router.push("/dashboard")
    }
  };
  return (
    <div className="bg-gradient-to-r from-emerald-50 to-teal-100 min-h-screen py-12 px-4 font-sans">
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-3xl overflow-hidden border-4 border-emerald-200">
        {/* Header Title */}
        <div className="bg-emerald-600 text-white text-center py-10 px-6">
          <h1
            className="text-4xl md:text-6xl font-bold tracking-wider"
            style={{ fontFamily: "Amiri, serif" }}
          >
            Beautiful Islamic Girl Names
          </h1>
          <p className="text-xl mt-4 opacity-90">
            With Meaningful Interpretations from the Quran & Tradition
          </p>
          <button
            type="button "
            className="border-3 border-gray-200 p-1 mt-2"
            onClick={handleBtn}
          >
            open here
          </button>
          <div className="mt-6 flex justify-center">
            <div className="w-32 h-1 bg-gold-300 rounded"></div>
            <div className="w-16 h-1 bg-gold-300 rounded mx-4"></div>
            <div className="w-32 h-1 bg-gold-300 rounded"></div>
          </div>
        </div>

        {/* Names Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-10 bg-gradient-to-b from-teal-50 to-white">
          {names.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md border border-emerald-100 hover:shadow-lg hover:border-emerald-300 transition-all duration-300 text-center"
            >
              <h3
                className="text-2xl font-semibold text-emerald-800 mb-2"
                style={{ fontFamily: "Amiri, serif" }}
              >
                {item.name}
              </h3>
              <p className="text-gray-700 text-sm italic">{item.meaning}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="bg-emerald-600 text-white text-center py-6">
          <p className="text-lg">
            Choose a name that carries blessings and beauty 🌸
          </p>
        </div>
      </div>
    </div>
  );
};

export default Banner;
