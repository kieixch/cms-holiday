"use client";

type TestimonialItem = {
  stars: number;
  quote: string;
  author: string;
  location: string;
};

const TESTIMONIAL_SETS = [0, 1, 2];

export function V3TestimonialSlider({ items }: { items: TestimonialItem[] }) {
  if (items.length === 0) return null;

  return (
    <div
      className="v3-testi-slider"
      role="region"
      aria-label="Testimoni traveler"
    >
      <div className="v3-testi-viewport">
        <div className="v3-testi-track">
          {TESTIMONIAL_SETS.map((set) => (
            <div
              className="v3-testi-set"
              key={set}
              aria-hidden={set > 0 ? true : undefined}
            >
              {items.map((item, position) => (
                <article className="v3-testi-card" key={`${set}-${position}`}>
                  <span className="v3-testi-card__stars">
                    {"★".repeat(Math.max(0, Math.min(5, item.stars)))}
                  </span>
                  <span className="v3-testi-card__quote" aria-hidden="true">
                    “
                  </span>
                  <p>{item.quote}</p>
                  <span className="v3-testi-card__rule" aria-hidden="true" />
                  <footer>
                    <strong>
                      {item.author} / {item.location}
                    </strong>
                    <span>{item.stars.toFixed(1)}</span>
                  </footer>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
