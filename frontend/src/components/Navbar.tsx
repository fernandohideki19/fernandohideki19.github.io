import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const navLinks = [
    { name: "Início", href: "#home" },
    { name: "Sobre mim", href: "#about" },
    { name: "Tecnologias", href: "#skills" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const reduceMotion = useReducedMotion();

    return (
        <motion.header
            initial={reduceMotion ? false : { opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.6 }}
            className="fixed top-0 left-0 w-full z-50
                       border-b border-white/5
                       bg-background/80 backdrop-blur-xl"
        >
            <nav className="max-w-7xl mx-auto px-6
                            h-20 flex items-center
                            justify-between">

                {/* Logo */}
                <a
                    href="#home"
                    className="text-2xl font-bold tracking-tight"
                >
                    FW<span className="text-primary">.</span>
                </a>

                {/* Navegação desktop */}
                <div className="hidden md:flex
                                items-center gap-8">

                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm text-text-secondary
                                       hover:text-white
                                       transition-colors duration-300"
                        >
                            {link.name}
                        </a>
                    ))}

                </div>

                {/* Botão mobile */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    className="md:hidden text-text-primary
                               cursor-pointer"
                >
                    {menuOpen ? <X /> : <Menu />}
                </button>

            </nav>

            {/* Navegação mobile */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        id="mobile-navigation"
                        initial={reduceMotion ? false : {
                            opacity: 0,
                            height: 0
                        }}
                        animate={{
                            opacity: 1,
                            height: "auto"
                        }}
                        exit={{
                            opacity: 0,
                            height: 0
                        }}
                        transition={{ duration: reduceMotion ? 0 : 0.2 }}
                        className="md:hidden bg-surface
                                   border-t border-white/5
                                   overflow-hidden"
                    >
                        <div className="flex flex-col
                                        gap-5 px-6 py-6">

                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="text-text-secondary
                                               hover:text-white"
                                >
                                    {link.name}
                                </a>
                            ))}

                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}