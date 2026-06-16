import Button from "./Button";
export default function Hero() {

    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#FAF7F2] via-[#F3EFE6] to-[#E8E1D8]"/>
            <div className="absolute top-1/3 w-[600px] h-[600px] rounded-full bg-[#A8B89C]/30 blur-[120px] -z-10"/>
            
            <h1 className="text-5xl md:text-4xl font-semibold tracking-tight max-w-3xl">Savourez la joie! Savourez EDEH-DEGUE.</h1>
            <h5 className="text-xl md:text-2xl font-medium text-[#6B5D4F] mt-4">Nourrissez votre corps, naturellement</h5>
            <p className="mt-6 text-lg text-[#6B5D4F] max-w-xl">Découvrez notre sélection de produits laitiers, délicieux et sains.</p>

            <div className="mt-10 flex gap-4">
                <Button variant="primary">Découvrir nos produits</Button>
                <Button variant="secondary">En savoir plus</Button>
            </div>
        </section>

    );

}