import React from "react";

function FeaturesGrid() {
  return (
    <section class="max-w-[1110px] mx-auto px-6 xl:px-0 py-12 md:py-16 lg:py-20">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center">
        {}
        <div class="rounded-3xl overflow-hidden shadow-lg h-[240px] sm:h-[320px] md:h-[400px] relative bg-[#F16718]">
          <img
            src="/phone.jpg"
            alt="Phone and Keyboard"
            class="w-full h-full object-cover opacity-90 mix-blend-multiply"
          />
        </div>

        {}
        <div class="rounded-3xl overflow-hidden shadow-lg h-[240px] sm:h-[320px] md:h-[400px]">
          <img
            src="/glass.jpg"
            alt="Glass and Keyboard"
            class="w-full h-full object-cover"
          />
        </div>

        {}
        <div class="flex flex-col justify-center text-center md:text-left pt-6 md:pt-0 md:pl-4 lg:pl-8">
          <h2 class="text-[32px] lg:text-[36px] font-black uppercase leading-[1.1em] text-[#162542] tracking-normal">
            Mechanical <br /> Wireless <br /> Keyboard
          </h2>
          <p class="mt-6 text-[#7B8BAD] text-[16px] leading-[1.6em] font-medium max-w-[400px] mx-auto md:mx-0">
            The Typemaster keyboard boasts top-notch build and practical design.
            It offers a wide variety of switches and keycaps, along with
            reliable wireless connectivity.
          </p>
        </div>
      </div>
    </section>
  );
}

export default FeaturesGrid;
