import Card from "./Card";

const products = [
    {
        name: "Lait Naturel",
        description: "Un lait crémeux et naturel, parfait pour vos boissons et recettes.",
        price: "2300 FCFA"
    },
    {
        name: "Lait aux Fruits",
        description: "Un lait parfumé aux fruits frais, idéal pour vos smoothies et céréales.",
        price: "2600 FCFA"
    },
    {
        name: "Lait au Chocolat",
        description: "Un lait riche au chocolat, parfait pour vos boissons chaudes et desserts.",
        price: "2900 FCFA"
    },
    {
        name: "Lait au Vanille",
        description: "Un lait parfumé à la vanille, idéal pour vos boissons et recettes sucrées.",
        price: "2600 FCFA"
    }
];

export default function Shop() {
    return (
        <section className="py-24 px-6 max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">Notre sélection de produits</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <Card 
                        key={product.name}
                        name={product.name}
                        description={product.description}
                        price={product.price}
                    />
                ))}
            </div>
        </section>
    );
}