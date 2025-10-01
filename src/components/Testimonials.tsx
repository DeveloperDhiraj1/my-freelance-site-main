import { useState } from "react";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([
    {
      id: 1,
      name: "Rajesh Kumar",
      role: "",
      content: "Dhiraj delivered an exceptional website...",
      rating: 5,
      avatar: "RK",
    },
    {
      id: 2,
      name: "Amit Singh",
      role: "",
      content: "Working with Dhiraj was a game-changer...",
      rating: 5,
      avatar: "AS",
    },
  ]);

  const [newReview, setNewReview] = useState({
    name: "",
    content: "",
    rating: 0,
  });

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? "text-secondary fill-secondary" : "text-muted-foreground"
        }`}
      />
    ));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.content || newReview.rating === 0) return;

    const id = testimonials.length + 1;
    const avatar = newReview.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

    setTestimonials([
      ...testimonials,
      { id, name: newReview.name, role: "", content: newReview.content, rating: newReview.rating, avatar },
    ]);

    setNewReview({ name: "", content: "", rating: 0 });
  };

  return (
    <section id="testimonials" className="py-20 bg-surface">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Client Testimonials
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card key={testimonial.id} className="hover-lift border-border/50">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Quote className="w-8 h-8 text-primary/30 mr-4" />
                  <div className="flex space-x-1">{renderStars(testimonial.rating)}</div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <span className="text-primary font-semibold text-sm">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-muted-foreground text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* User Review Form */}
        <div className="max-w-xl mx-auto">
          <h3 className="text-2xl font-semibold text-foreground mb-4">Submit Your Review</h3>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              value={newReview.name}
              onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
              className="p-3 border rounded-md"
              required
            />
            <textarea
              placeholder="Your Review"
              value={newReview.content}
              onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
              className="p-3 border rounded-md"
              rows={4}
              required
            />
            <div className="flex items-center gap-2">
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  className={`w-6 h-6 cursor-pointer ${
                    i < newReview.rating ? "text-secondary fill-secondary" : "text-muted-foreground"
                  }`}
                  onClick={() => setNewReview({ ...newReview, rating: i + 1 })}
                />
              ))}
            </div>
            <button type="submit" className="bg-primary text-white py-2 px-6 rounded-md">
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
