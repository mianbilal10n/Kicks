import React, { useState } from 'react';
import { HeroSlide, FilterCategory } from '../types';

/**
 * Single fixed hero image path — swap this one variable to replace the hero image.
 */
const HERO_IMAGE =
  '/assets/aistudio/file_000000001d0c8211bbd47f9ae50993d3_027d9d81.png';

interface HeroProps {
  slides?: HeroSlide[];
  onShopNow: (category: FilterCategory) => void;
  onExploreMore?: () => void;
}

/**
 * Single Fixed Hero Section:
 * Renders the 2:3 portrait hero image cleanly at full natural aspect ratio with no overlays,
 * no extra text, and no carousel. Two invisible pill hit-areas sit directly over the drawn buttons.
 */
export const Hero: React.FC<HeroProps> = ({ onShopNow, onExploreMore }) => {
  const [isFlashing, setIsFlashing] = useState(false);

  const triggerPressFlash = () => {
    setIsFlashing(true);
    window.setTimeout(() => {
      setIsFlashing(false);
    }, 150);
  };

  const handleShopNowClick = () => {
    triggerPressFlash();
    if (onExploreMore) {
      onExploreMore();
      return;
    }
    document
      .getElementById('new-arrivals')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExploreMoreClick = () => {
    triggerPressFlash();
    onShopNow('all');
  };

  return (
    <section
      aria-label="Featured Drop"
      className="mt-[12px] w-full md:rounded-[28px] md:bg-[#f2f2f2]"
    >
      <div className="relative mx-auto w-full overflow-hidden rounded-[28px] md:max-w-[560px]">
        <img
          src={HERO_IMAGE}
          alt="Step Into Greatness — Premium sneakers for every step of your journey."
          referrerPolicy="no-referrer"
          className="block h-auto w-full object-contain select-none transition-opacity duration-150"
          style={{ opacity: isFlashing ? 0.85 : 1 }}
        />

        {/* Invisible clickable area over the drawn "Shop Now →" pill */}
        <button
          type="button"
          aria-label="Shop Now"
          onClick={handleShopNowClick}
          className="absolute cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          style={{
            left: '7.4%',
            top: '43.4%',
            width: '30.6%',
            height: '6.1%',
            borderRadius: '999px',
          }}
        />

        {/* Invisible clickable area over the drawn "Explore More" pill */}
        <button
          type="button"
          aria-label="Explore More"
          onClick={handleExploreMoreClick}
          className="absolute cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          style={{
            left: '40%',
            top: '43.4%',
            width: '27.4%',
            height: '6.1%',
            borderRadius: '999px',
          }}
        />
      </div>
    </section>
  );
};
