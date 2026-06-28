import * as React from "react";
import { Star } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    stars: 5,
    text: "I had lost a lot before and honestly didn't trust anyone in this space. But by chance, Tradematt team came across to me and Then I observed their work for a month. Then I started with a small amount… and now I've seen real growth. Finally, I feel confident again in trading.",
    name: "Ahmed Alsayed",
    role: "Business Man",
  },
  {
    stars: 5,
    text: "Learning to trade was frustrating—I watched videos, read articles, but still felt lost. Tradematt broke things down in a simple way and connected the dots. Now I understand how fundamentals and technicals work together.",
    name: "Roberto Villegas",
    role: "Sales Head",
  },
  {
    stars: 4,
    text: "I got into trading just to make some side income. Didn't expect much, but with Tradematt's help, I've learned the right way—and now I'm making good returns. It feels great to grow step by step.",
    name: "Abid Hussain",
    role: "",
  },
  {
    stars: 5,
    text: "Affia's mentorship is a game-changer. I've tried many signal providers, but none were this accurate or supportive. Tradematt delivers real-time insights and teaches the 'why' behind every trade. I finally feel confident entering the market on my own.",
    name: "Aliyah Tatum",
    role: "Interior Designer",
  },
  {
    stars: 5,
    text: "I joined Tradematt after a friend recommended it, and honestly, it's the best decision I've made. Affia's deep analysis and the team's quick support have helped me grow my account steadily. Their copy trading service also gives great returns without stress.",
    name: "Jacob Browlow",
    role: "IT Professional",
  },
  {
    stars: 5,
    text: "Honestly, I didn't expect much when I joined. But after seeing the results and how responsive the team is—especially Frank—I'm sticking with Tradematt for the long run. It just works.",
    name: "Mannan Kazin",
    role: "Engineer",
  },
];

function StarRow({ stars }: { stars: number }) {
  return (
    <div className="mb-4 flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < Math.floor(stars);
        const half = !filled && i < stars && stars % 1 !== 0;
        return (
          <Star
            key={i}
            size={18}
            className={cn(
              "text-orange",
              filled || half ? "fill-orange text-orange" : "fill-none text-orange/35",
            )}
            fill={filled || half ? "currentColor" : "none"}
          />
        );
      })}
    </div>
  );
}

const TestimonialsSection = () => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <section className="bg-background px-4 py-20">
      <div className="container mx-auto">
        <div className="mb-2 flex items-center gap-3">
          <span className="section-line" />
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            <span className="text-primary">Why</span> <strong>Traders</strong>{" "}
            <span className="text-primary">Trust</span> <strong>Tradematt</strong>
          </h2>
        </div>
        <p className="mb-12 ml-0 text-muted-foreground md:ml-16">
          Trusted by Traders Worldwide for Accuracy, Support, and Results
        </p>

        <Carousel
          setApi={setApi}
          opts={{ align: "start", loop: true, skipSnaps: false }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {testimonials.map((t, i) => (
              <CarouselItem key={t.name + i} className="pl-2 md:basis-1/3 md:pl-4">
                <div className="flex h-full min-h-[280px] flex-col justify-between rounded-xl border border-border bg-secondary p-8">
                  <div>
                    <StarRow stars={t.stars} />
                    <p className="text-sm leading-relaxed text-foreground">&ldquo;{t.text}&rdquo;</p>
                  </div>
                  <div className="mt-6">
                    <h4 className="font-bold text-foreground">{t.name}</h4>
                    {t.role ? <p className="text-sm text-muted-foreground">{t.role}</p> : null}
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => api?.scrollTo(i)}
              className={cn(
                "h-2.5 rounded-full transition-all",
                current === i ? "w-8 bg-primary" : "w-2.5 bg-primary/30 hover:bg-primary/50",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
