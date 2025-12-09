import React, { useRef } from "react";

const cards = [
  "https://cloudassets.starbucks.com/is/image/sbuxcorp/HappyHolidaysFY26",
  "https://preprodtsbstorage.blob.core.windows.net/cms/uploads/7c6f7c64_3f89_4ba2_9af8_45fc6d94ad35_1_1bdd3bf075.webp",
  "https://preprodtsbstorage.blob.core.windows.net/cms/uploads/71d3780c_be6e_46b1_ab01_8a2bce244a7f_1_1_2d1afadaa0.png",
  "https://cloudassets.starbucks.com/is/image/sbuxcorp/RollerRabbitFY26",
  "https://cloudassets.starbucks.com/is/image/sbuxcorp/HolidayWordmarkFY26",
  "https://cloudassets.starbucks.com/is/image/sbuxcorp/CupOfCheerFY26",
  "https://cloudassets.starbucks.com/is/image/sbuxcorp/GingerbreadFY26",
  "https://cloudassets.starbucks.com/is/image/sbuxcorp/ThankYouRibbonFY26",
  

  
  
];

const GiftPage = () => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="w-full  bg-white-400 ">

   
      <div className="px-10 mt-10">
        <h1 className="text-4xl font-bold">Gift cards</h1>


        <div className="flex gap-5 mt-7 overflow-x-auto scrollbar-hide">
          {["For You", "Birthday", "Holidays", "Thanks", "Work", "Congrats"].map(
            (item) => (
              <button
                key={item}
                className="px-5 py-2 bg-gray-100 hover:bg-gray-200 rounded-full font-medium transition"
              >
                {item}
              </button>
            )
          )}
        </div>

        <h2 className="mt-10 text-xl font-semibold">FEATURED</h2>

        <div className="relative mt-5">
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/60 hover:bg-white p-3 rounded-full shadow"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeWidth="2" d="m15 19-7-7 7-7" />
            </svg>
          </button>

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scroll-smooth scrollbar-hide px-12"
          >
            {cards.map((img, i) => (
              <div
                key={i}
                className="min-w-[300px] h-[180px] rounded-xl overflow-hidden shadow hover:scale-105 transition duration-300"
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/60 hover:bg-white p-3 rounded-full shadow"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeWidth="2" d="m9 5 7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="mt-10 bg-gray-100 p-6 rounded-xl flex items-center gap-5">
          <img
            src="https://www.starbucks.com/weblx/images/gift/group-gift-cards.png"
            className="w-16"
            alt="starbucks-logo"
          />
          <p className="text-lg">
            Effortlessly send up to 10 eGifts per purchase. Select a design to
            start!
          </p>
        </div>
      </div>

      <div className="mt-12 bg-[#d7ebe5] px-10 py-10">
        <h2 className="text-2xl font-semibold">Received a gift card?</h2>
        <p className="text-gray-700 mt-1">Earns 2★ per $1</p>

        <div className="flex gap-4 mt-5">
          <button className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-900 transition">
            Add or Reload
          </button>
          <button className="border border-black px-5 py-2 rounded-full hover:bg-gray-100 transition">
            Check balance
          </button>
        </div>
      </div>
    </div>
  );
};

export default GiftPage;