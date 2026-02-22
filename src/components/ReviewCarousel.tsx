import { Star } from "lucide-react";
import { useRef, useEffect } from "react";

const reviews = [
  { name: "Rajesh Kumar", rating: 5, text: "Exceptional construction quality! They completed our villa on time with zero defects. Highly recommended for premium builds.", location: "Jaipur" },
  { name: "Priya Sharma", rating: 5, text: "Their solar installation cut our electricity bill by 75%. The team was professional and the monitoring app is fantastic.", location: "Delhi" },
  { name: "Amit Patel", rating: 5, text: "Best electrical contractors we've worked with. Our entire factory wiring was done flawlessly with all safety certifications.", location: "Ahmedabad" },
  { name: "Sunita Verma", rating: 5, text: "From design to handover, every step was transparent. Our dream home is now a reality. Thank you PowerStruct!", location: "Lucknow" },
  { name: "Vikram Singh", rating: 5, text: "Installed 50KW solar for our warehouse. ROI in under 3 years! Great after-sales support too.", location: "Chandigarh" },
  { name: "Neha Gupta", rating: 4, text: "Very professional team. They handled our office renovation beautifully within the budget. Would hire again.", location: "Mumbai" },
];

const ReviewCarousel = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let animId: number;
    let scrollPos = 0;
    const speed = 0.5;
    
    const animate = () => {
      scrollPos += speed;
      if (scrollPos >= el.scrollWidth / 2) scrollPos = 0;
      el.scrollLeft = scrollPos;
      animId = requestAnimationFrame(animate);
    };
    
    animId = requestAnimationFrame(animate);
    
    const pause = () => cancelAnimationFrame(animId);
    const resume = () => { animId = requestAnimationFrame(animate); };
    
    el.addEventListener("touchstart", pause);
    el.addEventListener("touchend", resume);
    
    return () => {
      cancelAnimationFrame(animId);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchend", resume);
    };
  }, []);

  const allReviews = [...reviews, ...reviews];

  return (
    <section id="reviews" className="py-12">
      <div className="px-5 mb-6">
        <span className="text-accent font-heading font-semibold text-xs uppercase tracking-[0.2em]">Testimonials</span>
        <h2 className="font-heading font-extrabold text-3xl text-foreground mt-2">Client Reviews</h2>
      </div>

      <div ref={scrollRef} className="flex gap-4 overflow-x-hidden px-5">
        {allReviews.map((review, i) => (
          <div
            key={i}
            className="glass-card p-5 min-w-[280px] max-w-[280px] flex-shrink-0"
          >
            <div className="flex gap-0.5 mb-3">
              {Array.from({ length: review.rating }).map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-accent text-accent" />
              ))}
              {Array.from({ length: 5 - review.rating }).map((_, j) => (
                <Star key={j} className="w-4 h-4 text-muted-foreground/30" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">"{review.text}"</p>
            <div>
              <p className="font-heading font-semibold text-sm text-foreground">{review.name}</p>
              <p className="text-xs text-muted-foreground">{review.location}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReviewCarousel;
