import{ ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary";
}

export default function Button({
  children,
  variant = "primary",
  className="",
  ...props
}: ButtonProps) {
    const base =
        "px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-[1.02]";

        const variants = {
            primary: 
            "bg-[#2D3B2E] text-[#FAF7F2] shadow-[0_0_24px_rgba(45,59,46,0.25)] hover:shadow-[0_0_32px_rgba(45,59,46,0.4)]",
            secondary:
             "bg-transparent border border-[#2D3B2E]/20 text-[#2D3B2E] hover:bg-[#2D3B2E]/5 ",

        };
    return (
        <button className={`${base} ${variants[variant]} ${className}`} {...props}>
            {children}
        </button>

    );

}