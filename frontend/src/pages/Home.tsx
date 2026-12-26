import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TechStack from "../components/TechStack";
import {motion, useReducedMotion} from "motion/react";

export default function Home() {

    const reduceMotion = useReducedMotion();
    return (
        <>
            <Navbar />

            <main>

                <Hero />

                <section
                    id="about"
                    className="max-w-7xl mx-auto
                               px-6 py-24 md:py-32"
                >
                    <div className="grid grid-cols-1
                                    md:grid-cols-2
                                    items-center gap-12 lg:gap-20">
                        
                        <motion.div initial={reduceMotion ? false : {
                            opacity: 0,
                            x: 30
                        }}
                        whileInView={{
                            opacity: 1,
                            x: 0
                        }}
                        viewport={{ once: true }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.7
                        }}
                        className="flex flex-col justify-center">

                            <h2 className="text-3xl md:text-5xl
                                            font-bold mb-8">
                                Sobre mim
                            </h2>

                            <p className="text-text-secondary
                                        text-lg leading-relaxed
                                        max-w-3xl">
                                Bacharel em Engenharia de Software pela UniSENAI - Campus Londrina
                                <br></br>
                                Pós-Graduado em MBA em Engenharia de Software pela UTFPR - Campus Cornélio Procópio
                                <br></br>
                                Pós-Graduado em Inteligência Artificial aplicado à Indústria pela UniSENAI - Campus Londrina
                                <br></br>
                                Atualmente cursando Mestrado em Inteligência Artificial na UTFPR - Campus Cornélio Procópio. 
                                <br></br>
                                <br></br>
                                Minha atuação é voltada ao desenvolvimento
                                de software e à pesquisa em inteligência
                                artificial, com foco em Deep Learning,
                                visão computacional, reconhecimento de
                                ações em vídeos.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={reduceMotion ? false : {
                                opacity: 0,
                                x: 30
                            }}
                            whileInView={{
                                opacity: 1,
                                x: 0
                            }}
                            viewport={{ once: true }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.7
                            }}
                            className="flex justify-center"
                        >
                            <div className="relative w-full max-w-sm">

                                {/* Iluminação ao redor da foto */}
                                <div
                                    aria-hidden="true"
                                    className="absolute -inset-4
                                            bg-primary/20
                                            rounded-3xl blur-3xl"
                                />

                                {/* Moldura */}
                                <div className="relative p-2
                                                bg-surface/80
                                                border border-primary/40
                                                rounded-3xl
                                                hover:border-primary
                                                transition-colors
                                                duration-500">

                                    <img
                                        src="/images/profile.JPG"
                                        alt="Fernando Hideki Watanabe"
                                        loading="lazy"
                                        className="w-full aspect-[4/5]
                                                object-cover
                                                rounded-2xl"
                                    />

                                </div>

                                {/* Identificação */}
                                <div className="relative text-center mt-6">

                                    <h3 className="text-xl font-semibold">
                                        Fernando Hideki Watanabe
                                    </h3>

                                    <p className="text-text-secondary
                                                text-sm mt-2">
                                        Desenvolvedor & Pesquisador em I.A
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <TechStack />

            </main>
        </>
    );
}