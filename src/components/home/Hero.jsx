"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Hero({ data }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const isSlider = data.media.length > 1;
  const showText = data.variant === 'text-slider';

  // Extract layout config with safe defaults
  const heightClass = data.layout?.height || 'h-[70vh]';
  const overlayClass = data.layout?.overlayOpacity || 'bg-black/40';
  const headlineClass = data.layout?.headlineSize || 'text-4xl md:text-5xl lg:text-6xl';
  const subheadlineClass = data.layout?.subheadlineSize || 'text-base md:text-lg lg:text-xl';

  // Determine alignment classes
  const getAlignmentClasses = (alignment) => {
    switch (alignment) {
      case 'left':
        return 'items-start text-left px-6 md:px-16';
      case 'right':
        return 'items-end text-right px-6 md:px-16';
      case 'center':
      default:
        return 'items-center text-center px-4';
    }
  };

  const alignmentClasses = getAlignmentClasses(data.layout?.textAlignment);

  // Autoplay logic for slider
  useEffect(() => {
    if (!isSlider) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % data.media.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isSlider, data.media.length]);

  return (
    <>
    <header className={`relative w-full ${heightClass} flex items-center justify-center overflow-hidden bg-[#08345f]`}>
      
      {/* Media Rendering */}
      {data.media.map((item, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Configurable Dark Overlay */}
          {showText && <div className={`absolute inset-0 ${overlayClass} z-10`}></div>}
          {showText && <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#08213c] via-[#08345f]/80 to-[#08345f]/20"></div>}

          {item.type === 'video' ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
              src={item.src}
            />
          ) : (
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url('${item.src}')` }}
            ></div>
          )}

          {/* Text & CTA Overlay */}
          {showText && index === currentSlide && (item.headline || item.subheadline || item.ctaText) && (
            <div className={`absolute inset-0 z-20 flex flex-col justify-center w-full max-w-7xl mx-auto ${alignmentClasses}`}>
              <span className="mb-5 inline-flex w-fit items-center gap-2 bg-white/12 border border-white/20 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#ffd05b] backdrop-blur">
                Admissions Open
              </span>
              
              {/* Conditional Headline */}
              {item.headline && (
                <h1 className={`${headlineClass} font-black text-white mb-4 drop-shadow-lg tracking-normal leading-tight max-w-4xl`}>
                  {item.headline}
                </h1>
              )}
              
              {/* Conditional Subheadline */}
              {item.subheadline && (
                <p className={`${subheadlineClass} text-white/88 mb-8 drop-shadow-md max-w-2xl font-semibold leading-relaxed`}>
                  {item.subheadline}
                </p>
              )}
              
              {/* Conditional Button */}
              {item.ctaText && item.ctaLink && (
                <Link
                  href={item.ctaLink}
                  className="button-primary px-8 py-3 text-sm md:text-base inline-flex w-fit"
                >
                  {item.ctaText}
                </Link>
              )}
            </div>
          )}
        </div>
      ))}

      {/* Slider Navigation Dots */}
      {isSlider && (
        <div className="absolute bottom-5 z-30 flex space-x-3 w-full justify-center">
          {data.media.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide ? `w-8 bg-[#f7b731]` : 'w-2.5 bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>
      )}
    </header>

    <section className="relative z-30 bg-[#f7f4ee] px-4">
      <div className="max-w-7xl mx-auto -mt-5 sm:-mt-7">
        <div className="grid grid-cols-1 sm:grid-cols-3 bg-white text-[#08345f] shadow-2xl border border-[#e7dfd2] rounded-sm overflow-hidden">
          <div className="border-b sm:border-b-0 sm:border-r border-[#e7dfd2] p-4 sm:p-5">
            <p className="text-xs font-black uppercase tracking-widest text-[#c83c32]">Board</p>
            <p className="mt-1 font-black text-base sm:text-lg">CBSE</p>
          </div>
          <div className="border-b sm:border-b-0 sm:border-r border-[#e7dfd2] p-4 sm:p-5">
            <p className="text-xs font-black uppercase tracking-widest text-[#c83c32]">Focus</p>
            <p className="mt-1 font-black text-base sm:text-lg">Holistic Growth</p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xs font-black uppercase tracking-widest text-[#c83c32]">Visit</p>
            <p className="mt-1 font-black text-base sm:text-lg">Book A Tour</p>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
