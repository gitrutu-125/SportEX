import React, { useEffect, useRef, useState, useCallback } from "react";

export default function Slider({ slides = [], autoPlay = true, intervalMs = 3000 }) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  const goPrev = () => setIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  const goNext = useCallback(() => setIndex((i) => (i + 1) % slides.length), [slides.length]);
  const goTo = (i) => setIndex(i);

  useEffect(() => {
    if (!autoPlay || slides.length <= 1) return;
    timerRef.current = setInterval(goNext, intervalMs);
    return () => clearInterval(timerRef.current);
  }, [slides.length, autoPlay, intervalMs, goNext]);

  if (!slides.length) return null;

  return (
    <div className="slides">
      {slides.map((slide, i) => (
        <div key={i} className={`slide ${i === index ? "active" : ""}`}>
          <img src={slide.src} alt={`Slide ${i + 1}`} />
          {i === index && <div className="banner-text">{slide.text}</div>}
        </div>
      ))}

      <button className="arrow prev" onClick={goPrev}>‹</button>
      <button className="arrow next" onClick={goNext}>›</button>

      <div className="dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
