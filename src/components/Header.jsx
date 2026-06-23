import React from "react";

function Header() {
  return (
    <header class="max-w-[1110px] mx-auto px-6 xl:px-0 py-8 md:py-12 flex items-center justify-between">
      {}
      <div class="w-10 h-10 bg-[#F16718] rounded-xl flex items-center justify-center text-white font-black text-[20px] tracking-tighter">
        TM
      </div>

      {}
      <button class="bg-[#E9EEF2] hover:bg-[#7B8BAD] hover:text-white text-[#162542] font-bold py-4 px-7 rounded-lg uppercase text-[16px] tracking-wider transition-colors duration-300 cursor-pointer">
        Pre-order now
      </button>
    </header>
  );
}

export default Header;
