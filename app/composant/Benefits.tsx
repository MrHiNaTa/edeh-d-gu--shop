import Card from "./Card";

const benefits = [
    {
        title: "100% Biologique",
        description: "Nos produits sont fabriqués à partir d'ingrédients biologiques de haute qualité, garantissant une alimentation saine et respectueuse de l'environnement.",
    },
    {
        title: "Riche en Protéines",
        description: "Une source naturelle et complète pour votre énergie quotidienne.",
    },
    {
        title: "Sans Lactose",
        description: "Parfait pour les personnes intolérantes au lactose ou cherchant une alternative plus digeste.",
    },
    {
        title: "Délicieux et Polyvalents",
        description: "Idéals pour les smoothies, les céréales, ou simplement à déguster seuls.",
    }
];

export default function Benefits() {
    return (
        <section className="py-24 px-6 max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">Pourquoi choisir nos produits laitiers</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {benefits.map((benefit) => (
                    <Card 
                    key={benefit.title}
                    name={benefit.title}
                    description={benefit.description}
                    price=""
                    >
                        <h3 className="text-lg font-semibold">{benefit.title}</h3>
                        <p className="text-sm text-[#6B5D4F] mt-2">{benefit.description}</p>
                    </Card>
                    ))}
            </div>
            </section>
    );

}
