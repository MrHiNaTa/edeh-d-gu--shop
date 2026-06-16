export default function About () {
    return (
        <section className="py-24 px-6 max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-[#E8E1D5] to-[#A8B89C] /40" />
            <div>
                <h2 className="text-3xl md:text-4xl font-semibold mb-4">À propos de nous</h2>
                <p className="text-lg text-[#6B5D4F] leading-relaxed">
                    Chez EDEH DEGUE ,le 'EDEH' signifie 'Joie', et nous nous efforçons de vous apporter la joie. EDEH-DEGUE, c'est le goût de la joie partagée, de moments heureux réunis autours d'un repas.
                </p>
                <p className="text-[#6B5D4F] leading-relaxed mt-4">
                    C'est pourquoi nous utilisons uniquement des ingrédients biologiques de haute qualité dans nos produits. Que vous soyez intolérant au lactose, végétalien, ou simplement à la recherche d'une option plus saine, nos produits sont conçus pour répondre à vos besoins tout en offrant une saveur exceptionnelle. Nous sommes fiers de contribuer à un avenir plus durable et plus sain, un verre à la fois.
                </p>
            </div>
        </section>
    );

}