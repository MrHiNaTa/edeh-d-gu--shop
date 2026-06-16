const testimonials = [
  {
    name: "Awa K.",
    text: "Le lait au chocolat est devenu mon péché mignon du matin, vraiment délicieux et naturel !",
    rating: 5,
    },
    {
    name: "Jean D.",
    text: "je suis intolérant au lactose, et le lait naturel de EDEH-DEGUE est une révélation pour moi, doux et facile à digérer.",
    rating: 5,
  },
    {
    name: "Samuel S.",
    text: "Qualité au top, packaging soigné, et la livraison a été rapide. Je recommande vivement !",
    rating: 4,
  },
];

export default function Testimonials() {
    return (
        <section className="py-24 px-6 max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">Ce que disent nos clients</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((testimonial) => (
                    <div key={testimonial.name} className="rounded-2xl border border-[#2D3B2E]/10 bg-white/60 backdrop-blur-md p-6 shadow-[0_8px_30px_rgba(45,59,46,0.08)]"
                    >
                        <div className="text-[#A8B89C] mb-2">
                            {"★".repeat(testimonial.rating)}{"☆".repeat(5 - testimonial.rating)}
                            </div>
                        <p className="text-sm text-[#6B5D4F] italic">"{testimonial.text}"</p>
                        <p className="mt-4 font-semibold text-sm">{testimonial.name}</p>
                    </div>
                
                ))}
            </div>
        </section>
    );
}