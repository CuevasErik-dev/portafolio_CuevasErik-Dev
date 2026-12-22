import CardProject from "../ui/CardProject";

const skill = ["Angular", "NgRx", "TypeScript", "Git", "Oracle"];

const Experiencia = () => {
    return (
        <section id="experiencia" className="max-w-6xl mx-auto px-6 py-16">
            <div className="mb-10 text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-black text-slate-800 dark:text-white tracking-tight">
                    Experiencia{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-indigo-500">
                        Profesional
                    </span>
                </h2>
                <p className="mt-2 text-sm md:text-base text-slate-500 dark:text-zinc-400 max-w-xl">
                    Mi experiencia trabajando en entornos reales de desarrollo de software bajo estándares de equipo.
                </p>
            </div>

            <div className="relative border-l-2 border-slate-200 dark:border-zinc-800 ml-3 md:ml-4 space-y-8">
                <div className="relative pl-8 md:pl-10">
                    <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-violet-600 ring-4 ring-white dark:ring-zinc-950" />

                    <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800 shadow-sm hover:border-violet-500/40 transition-colors">
                        <CardProject
                            title="Residente Profesional de Desarrollo de Software"
                            description="Open Road · Querétaro, México"
                            createdAt="Agosto - Diciembre 2026"
                        ></CardProject>

                        <section className="flex flex-col gap-1.5 pt-1 pb-12 sm:pb-2 pr-0 sm:pr-24">
                            <span className="text-xl font-mono uppercase tracking-wider text-slate-400 dark:text-zinc-500 font-bold ml-4 mt-3">
                                Contribución:
                            </span>
                            <p className="  text-sm text-slate-600 dark:text-zinc-400 ml-4 leading-relaxed">
                                Participación en el mantenimiento y mejora de la plataforma web interna de gestión y evaluación de riesgos,
                                enfocándome en la calidad del código, implementación de interfaces y consultas a base de datos.
                            </p>
                            <ul className="text-sm text-slate-500 dark:text-zinc-400 bg-slate-50/50 dark:bg-zinc-900/30 p-5 ml-4 rounded-xl border border-slate-100 dark:border-zinc-800/60 leading-relaxed list-disc list-inside">
                                <li>Mantenimiento preventivo y correctivo del codebase existente.</li>
                                <li>Estandarización de código siguiendo las convenciones y arquitectura del equipo.</li>
                                <li>Maquetación de vistas frontend para un dashboard y un módulo CRUD a partir de diseños definidos.</li>
                                <li>Ejecución de consultas SQL en Oracle para la obtención y validación de datos de los dashboards.</li>
                            </ul>
                        </section>

                        <div className="flex flex-row flex-wrap gap-2 ml-4 mt-4">
                            {
                                skill.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-[11px] font-mono tracking-wide font-medium bg-slate-50 dark:bg-zinc-900 text-slate-600 dark:text-zinc-300 px-2.5 py-1 rounded-md border border-slate-200 dark:border-zinc-800 transition-all duration-200 hover:bg-slate-100 dark:hover:bg-zinc-800"
                                    >
                                        {tag}
                                    </span>
                                ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experiencia;