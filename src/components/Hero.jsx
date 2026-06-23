import React from "react";

function Hero() {
  return (
    <section class="max-w-[1110px] mx-auto px-6 xl:px-0 pt-6 pb-16 md:py-16 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 relative">
      {}
      <div class="flex-1 text-center lg:text-left z-10">
        <h1 class="text-[56px] md:text-[68px] lg:text-[72px] font-black uppercase leading-[0.95em] text-[#162542] tracking-normal">
          Typemaster <br /> Keyboard
        </h1>

        <p class="mt-6 lg:mt-8 text-[#7B8BAD] font-medium text-[16px] md:text-[18px] leading-[1.6em] max-w-[440px] mx-auto lg:mx-0">
          Improve your productivity and gaming without breaking the bank.
          Upgrade to a high-quality mechanical typing experience.
        </p>

        {}
        <div class="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-8">
          <button class="w-full sm:w-auto bg-[#F16718] hover:bg-[#FF9B62] text-white font-bold py-5 px-8 rounded-xl uppercase tracking-wider text-[16px] transition-colors duration-300 shadow-lg shadow-[#F16718]/20 cursor-pointer">
            Pre-order now
          </button>

          <button class="text-[#7B8BAD] hover:text-[#162542] font-bold uppercase tracking-wider text-[16px] transition-colors duration-300 cursor-pointer">
            Release on 5/27
          </button>
        </div>
      </div>

      {}
      <div class="flex-1 w-full flex justify-center lg:justify-end lg:pl-4">
        <img
          src="/hero.jpg"
          alt="Typemaster Keyboard"
          class="rounded-3xl w-full max-w-[480px] lg:max-w-[540px] h-[320px] md:h-[420px] lg:h-[480px] object-cover shadow-2xl"
        />
      </div>
    </section>
  );
}

export default Hero;
