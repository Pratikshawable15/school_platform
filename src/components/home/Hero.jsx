"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Hero({ data, theme }) {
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
    <header className={`relative w-full ${heightClass} flex items-center justify-center overflow-hidden bg-gray-900`}>
      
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
              
              {/* Conditional Headline */}
              {item.headline && (
                <h1 className={`${headlineClass} font-extrabold text-white mb-4 drop-shadow-lg tracking-wide leading-tight max-w-4xl`}>
                  {item.headline}
                </h1>
              )}
              
              {/* Conditional Subheadline */}
              {item.subheadline && (
                <p className={`${subheadlineClass} text-gray-100 mb-8 drop-shadow-md max-w-2xl font-medium`}>
                  {item.subheadline}
                </p>
              )}
              
              {/* Conditional Button */}
              {item.ctaText && item.ctaLink && (
                <Link
                  href={item.ctaLink}
                  className={`${theme.accent} text-blue-950 hover:bg-opacity-90 px-8 py-3 rounded shadow-lg text-sm md:text-base font-bold transition transform hover:-translate-y-0.5`}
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
        <div className="absolute bottom-8 z-30 flex space-x-3 w-full justify-center">
          {data.media.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide ? `w-8 ${theme.accent}` : 'w-2.5 bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>
      )}
    </header>
  );
}