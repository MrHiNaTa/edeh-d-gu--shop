"use client"; 

import { useState } from "react";
import Button from "./Button";

const links = [
    { label: "Acueil", href:"#"},
    { label: "Boutique", href:"#Boutique"},
    { label: "Notre Histoire", href:"#Histoire"},
    { label: "Contact", href:"#Contact"},
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FAF7F2]/80 backdrop-blur-md border-b border-[#2D3B2E]/10">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                <span className="font-semibold text-lg">EDEH-DEGUE</span>

                {/* Desktop */}
                <ul className="hidden md:flex gap-8 text-sm text-[#6B5D4F]">
                    {links.map((l) => (
                        <li key={l.label}>
                            <a href={l.href} className="hover:text-[#2D3B2E] transition-color">
                                {l.label}
                                </a>
                                </li>
                    ))}
                    </ul>

                    <div className="hidden md:block">
                        <Button variant="primary" claasName="px-4 py-2 text-sm">
                            Mon compte </Button>
                            </div>
                            {/* Mobile burger */}
                            <button className="md:hidden text-[#2D3B2E]" onClick={() => setOpen(!open)}>
                                {open ? "X" : "☰"}
                                </button>
                                </div>
                                {/* Mobile menu */}
                                {open ? (
                                    <div className="md:hidden bg-[#FAF7F2] px-6 pb-4 flex flex-col gap-4 text-sm">
                                        {links.map((l) => (
                                            <a key={l.label} href={l.href} className="text-[#6B5DD4F] hover:text-[#2D3B2E]">
                                                {l.label}
                                                </a>
                                                ))}
                                                <Button variant="primary" className="px-4 py-2 text-sm self-start">
                                                    Mon compte</Button>
                                                    </div>
                                ) : null}
                                </nav>
                                );
                            }
                                