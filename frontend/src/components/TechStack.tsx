import { motion, useReducedMotion } from "motion/react";

import {
    Code2, 
    BrainCircuit, 
    ScanEye,  
    Database,
    Terminal, 
    ShieldCheck
} from "lucide-react";

const categories =[
    {
        title: "Software Development", 
        icon: Code2, 
        technologies: [
            "Java", 
            "Python",
            "Spring Boot", 
            "React", 
            "TypeScript"
        ]
    }, 
    {
        title: "Artificial Intelligence",
        icon: BrainCircuit,
        technologies: [
            "PyTorch",
            "Deep Learning", 
            "CNN", 
            "LSTM", 
            "Transformers"
        ]
    }, 
    {
        title: "Computer Vision",
        icon: ScanEye,
        technologies: [
            "OpenCV",
            "Image Processing",
            "Action Recognition",
        ]
    }, 
    {
        title: "Database", 
        icon: Database,
        technologies: [
            "PostgreSQL",
            "SQL", 
            "Oracle"
        ]
    }, 
    {
        title: "Development Tools",
        icon: Terminal,
        technologies: [
            "Git",
            "Docker",
            "Linux", 
            "Windows", 
            "MacOS", 
            "VS Code"
        ]
    }, 
    {
        title: "Software Testing & QA", 
        icon: ShieldCheck,
        technologies: [
            "Functional Testing",
            "Non-Functional Testing",
            "Integration Testing",
            "Regression Testing", 
            "Interface Testing", 
            "API Testing"
        ]
    }
]; 

export default function TechStack() {
    const reduceMotion = useReducedMotion();

    return (
        <section
            id="skills"
            className="max-w-7xl mx-auto px-6
                       py-24 md:py-32"
        >

            {/* Título da seção */}
            <motion.div
                initial={reduceMotion ? false : {
                    opacity: 0,
                    y: 30
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                    duration: reduceMotion ? 0 : 0.6
                }}
                className="mb-12"
            >

                <p className="text-secondary uppercase
                              tracking-widest text-sm mb-4">
                    Tech Stack
                </p>

                <h2 className="text-3xl md:text-5xl
                               font-bold mb-4">
                    Tecnologias & Competências
                </h2>

                <p className="text-text-secondary
                              max-w-2xl text-lg">
                    Ferramentas e tecnologias que utilizei/utilizo
                    no desenvolvimento de software e
                    na pesquisa científica.
                </p>

            </motion.div>

            {/* Grid de tecnologias */}
            <div className="grid grid-cols-1
                            sm:grid-cols-2 lg:grid-cols-3
                            gap-6">

                {categories.map((category, index) => {
                    const Icon = category.icon;

                    return (
                        <motion.article
                            key={category.title}
                            initial={reduceMotion ? false : {
                                opacity: 0,
                                y: 30
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}
                            viewport={{ once: true }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.5,
                                delay: reduceMotion ? 0 : index * 0.1
                            }}
                            whileHover={reduceMotion ? undefined : {
                                y: -6
                            }}
                            className="group relative
                                       bg-surface/60
                                       border border-border
                                       rounded-2xl p-7
                                       backdrop-blur-sm
                                       hover:border-primary/60
                                       hover:shadow-lg
                                       hover:shadow-primary/10
                                       transition-colors
                                       duration-300"
                        >

                            {/* Ícone */}
                            <div className="w-13 h-13 mb-6
                                            rounded-xl
                                            bg-primary/10
                                            flex items-center
                                            justify-center
                                            group-hover:bg-primary/20
                                            transition-colors">

                                <Icon
                                    size={26}
                                    className="text-primary"
                                />

                            </div>

                            {/* Título */}
                            <h3 className="text-xl
                                           font-semibold mb-5">

                                {category.title}

                            </h3>

                            {/* Tecnologias */}
                            <div className="flex flex-wrap gap-2">

                                {category.technologies.map(
                                    (technology) => (
                                        <span
                                            key={technology}
                                            className="px-3 py-1.5
                                                       text-sm
                                                       rounded-lg
                                                       bg-white/5
                                                       border border-white/5
                                                       text-text-secondary
                                                       hover:text-white
                                                       hover:border-primary/40
                                                       transition-colors"
                                        >
                                            {technology}
                                        </span>
                                    )
                                )}

                            </div>

                        </motion.article>
                    );
                })}

            </div>
        </section>
    );
}       