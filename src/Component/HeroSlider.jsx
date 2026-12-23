import { useEffect, useState } from "react";
import { HERO_BANNERS } from '../Data/Products';
import "./HeroSlider.css";

export default function HeroSlider({ onSelectCategory }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_BANNERS[activeIndex];

  const handleCtaClick = () => {
    onSelectCategory(current.targetCategory);
    const section = document.getElementById("shop-section");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero-wrapper">
      <div className="hero-card" style={{ background: current.bgGradient }}>
        <div className="hero-content">
          <span className="hero-tag">{current.tag}</span>
          <h1>{current.title}</h1>
          <p>{current.subtitle}</p>
          <button className="hero-cta" onClick={handleCtaClick}>
            {current.cta}
          </button>
        </div>

        <div className="hero-image-box">
          <img src={current.image} alt={current.title} />
        </div>
      </div>

      <div className="hero-dots">
        {HERO_BANNERS.map((banner, idx) => (
          <button
            key={banner.id}
            className={`hero-dot ${idx === activeIndex ? "active" : ""}`}
            onClick={() => setActiveIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
