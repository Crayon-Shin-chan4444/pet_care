"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    src: "/images/grooming-wash-area.png",
    alt: "中国高端宠物洗护店的明亮独立洗护区",
    title: "独立洗护区",
    text: "分区浴槽与玻璃隔断，减少宠物互相干扰。"
  },
  {
    src: "/images/grooming-dry-styling-area.png",
    alt: "中国高端宠物洗护店的吹干和美容造型区",
    title: "吹干造型区",
    text: "护理台、烘干舱和工具柜整齐分布，流程更安静。"
  },
  {
    src: "/images/grooming-reception-area.png",
    alt: "中国高端宠物洗护店的接待和等候区",
    title: "接待等候区",
    text: "主人可视化等候，宠物到店先适应再护理。"
  }
];

export function SpaceCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto max-w-[1180px] overflow-hidden rounded-lg bg-white shadow-soft" aria-label="店内护理空间轮播图">
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${activeSlide * 100}%)` }}
      >
        {slides.map((slide) => (
          <figure className="relative m-0 min-w-full" key={slide.title}>
            <img className="h-[360px] w-full object-cover md:h-[560px]" src={slide.src} alt={slide.alt} />
            <figcaption className="absolute bottom-5 left-5 right-5 rounded-lg bg-white/90 p-5 shadow-soft backdrop-blur md:right-auto md:max-w-[360px]">
              <strong className="block text-xl font-extrabold text-leaf">{slide.title}</strong>
              <span className="mt-1 block text-sm text-muted">{slide.text}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="flex items-center justify-center gap-3 bg-white px-4 py-4" aria-label="切换店内环境图片">
        {slides.map((slide, index) => (
          <button
            className={`h-3 w-3 rounded-full transition ${
              activeSlide === index ? "w-8 bg-leaf" : "bg-line hover:bg-mint"
            }`}
            type="button"
            aria-label={`查看${slide.title}`}
            aria-current={activeSlide === index}
            key={slide.title}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}
