import React from "react";

function FeaturesList() {
  const features = [
    {
      icon: "/icon-compatible.svg",
      title: "Highly Compatible",
      desc: "Easy to use and works well with all major computer brands, gaming consoles and mobile devices. Plug & play, no installation or driver needed.",
    },
    {
      icon: "/icon-bluetooth (1).svg",
      title: "Wireless with Bluetooth",
      desc: "Powerful 2.4G RF technology allows you to connect the cordless keyboard from up to 30ft away. Simply plug the unifying receiver into your computer.",
    },
    {
      icon: "/icon-battery (1).svg",
      title: "High Capacity Battery",
      desc: "Equipped with a long-lasting built-in battery, you’ll never have to spend a dime on replaceable ones. Enjoy 40 hours of usage time between charges.",
    },
    {
      icon: "/icon-light (1).svg",
      title: "RGB Backlit Modes",
      desc: "Choose from 4 backlight brightness levels and adjustable breathing speed. Each key glows intensely in the dark and helps you type in low light conditions.",
    },
  ];

  return (
    <section class="max-w-[1110px] mx-auto px-6 xl:px-0 pt-12 pb-24">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 text-center sm:text-left">
        {features.map((item, index) => (
          <div key={index} class="flex flex-col items-center sm:items-start">
            <div class="w-16 h-16 bg-[#F16718] rounded-2xl flex items-center justify-center shadow-md">
              <img
                src={item.icon}
                alt={item.title}
                class="w-6 h-6 object-contain"
              />
            </div>

            <h3 class="mt-8 text-[24px] font-black uppercase leading-tight text-[#162542] tracking-normal">
              {item.title}
            </h3>

            <p class="mt-6 text-[#7B8BAD] text-[15px] leading-[1.6em] font-medium">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturesList;
