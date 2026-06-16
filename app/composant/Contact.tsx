import Button from "./Button";

export default function Contact() {
    return (
        <section className="py-24 px-6 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold text-center mb-4">Contactez-nous</h2>
            <p className="text-center text-[#6B5D4F] mb-12">
                Une question, une suggestion ? N'hésitez pas à nous contacter !
            </p>

            <form className="flex flex-col gap-4">
                <input
                    type="text"
                    placeholder="Votre nom"
                    className="rounded-xl border border-[#2D3B2E]/15 bg-white/60 px-4 py-3 outline-none focus:border-[#2D3B2E]/40"
                />
                <input
                    type="email"
                    placeholder="Votre email"
                    className="rounded-xl border border-[#2D3B2E]/15 bg-white/60 px-4 py-3 outline-none focus:border-[#2D3B2E]/40"
                    />
                    <input
                    type="text"
                    placeholder="Sujet"
                    className="rounded-xl border border-[#2D3B2E]/15 bg-white/60 px-4 py-3 outline-none focus:border-[#2D3B2E]/40"
                />
                <textarea
                    placeholder="Votre message"
                    rows={5}
                    className="rounded-xl border border-[#2D3B2E]/15 bg-white/60 px-4 py-3 outline-none focus:border-[#2D3B2E]/40 "
                />
                <Button variant="primary" type="submit" className="self-center mt-2">
                    Envoyer
                    </Button>
            </form>
        </section>
    );
}