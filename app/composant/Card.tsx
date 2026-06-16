import Button from "./Button";

interface ProductCardProps {
  name: string;
  description: string;
  price: string;
  children?: React.ReactNode;
}

export default function Card({ name, description, price }: ProductCardProps) {
    return (
        <div
        className="
            relative rounded-2xl border border-[#2D3B2E]/10
            bg-white/60 backdrop-blur-md
            shadow-[0_8px_30px_rgba(45,59,46,0.08)]
            transition-all duration-300
            hover:bg-white/80 hover:shadow-[0_12px_40px_rgba(45,59,46,0.15)]
            hover:-translate-y-1
            p-6 flex flex-col gap-4
        "
        >
            <div className="aspect-square rounded-xl bg-gradient-to-br from-[#E8E1D5] to-[#A8B89C] /40" />
            <div>
                <h3 className="text-lg font-semibold">{name}</h3>
                <p className="text-sm text[#6B5D4F] leading-relaxed mt-2">{description}</p>
            
            </div>
            <div className="flex items-center justify-between mt-auto">
                <span className="font-semibold">{price}</span>
                <Button variant="primary" className="px-4 py-2 text-sm">Ajouter au panier</Button>
            </div>
        </div>

    );

}
