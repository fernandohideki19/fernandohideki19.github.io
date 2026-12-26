import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
    const reduceMotion = useReducedMotion();

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center
                       justify-center overflow-hidden
                       tech-grid pt-20"
        >

            {/* Iluminação de fundo */}
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
            >
                <div className="absolute top-1/4 left-1/4
                                w-80 h-80 md:w-125 md:h-125
                                bg-primary/15
                                rounded-full blur-[150px]"
                />

                <div className="absolute bottom-1/4 right-1/4
                                w-72 h-72 md:w-100 md:h-100
                                bg-secondary/10
                                rounded-full blur-[150px]"
                />
            </div>

            {/* Conteúdo principal */}
            <div className="relative z-10 max-w-5xl
                            mx-auto px-6 text-center
                            py-24">

                <motion.p
                    initial={reduceMotion ? false : {
                        opacity: 0, y: 20
                    }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.6
                    }}
                    className="text-secondary
                               font-medium tracking-wide mb-6"
                >
                    Olá, eu sou
                </motion.p>

                <motion.h1
                    initial={reduceMotion ? false : {
                        opacity: 0, y: 30
                    }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.8,
                        delay: reduceMotion ? 0 : 0.2
                    }}
                    className="text-5xl md:text-7xl lg:text-8xl
                               font-bold tracking-tight
                               leading-tight"
                >
                    Fernando Hideki

                    <span className="block bg-linear-to-r
                                     from-primary to-secondary
                                     bg-clip-text text-transparent">
                        Watanabe
                    </span>
                </motion.h1>

                <motion.h2
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.8,
                        delay: reduceMotion ? 0 : 0.5
                    }}
                    className="mt-6 text-xl md:text-3xl
                               text-text-secondary"
                >
                    Desenvolvedor & Pesquisador em Inteligência Artificial
                </motion.h2>

                <motion.div
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.6,
                        delay: reduceMotion ? 0 : 0.9
                    }}
                    className="mt-10 flex justify-center"
                >
                    <a
                        href="#about"
                        className="group inline-flex items-center
                                   gap-3 bg-primary px-7 py-4
                                   rounded-xl font-medium
                                   hover:bg-indigo-500
                                   transition-all duration-300
                                   hover:shadow-lg
                                   hover:shadow-primary/25"
                    >
                        Conheça meu trabalho

                        <ArrowRight
                            size={18}
                            className="group-hover:translate-x-1
                                       transition-transform"
                        />
                    </a>
                </motion.div>

            </div>

            {/* Indicador de rolagem */}
            <motion.a
                href="#about"
                aria-label="Ir para a seção Sobre mim"
                animate={reduceMotion ? { y: 0 } : {
                    y: [0, 8, 0]
                }}
                transition={{
                    duration: 2,
                    repeat: reduceMotion ? 0 : Infinity
                }}
                className="absolute bottom-8 left-1/2
                           -translate-x-1/2
                           text-text-secondary"
            >
                <ChevronDown size={28} />
            </motion.a>

        </section>
    );
}