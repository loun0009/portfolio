const education = [
    {
        school: 'Lycée Charles Baudelaire',
        degree: 'Bac général',
        years: '2019 - 2022',
        details: 'Spécialités mathématiques et NSI',
    },
    {
        school: 'IUT de Reims',
        degree: 'DUT Informatique',
        years: '2022 - 2024',
        details: 'Bases solides en développement, data et méthodologie projet',
    },
    {
        school: 'Esiee-it Paris',
        degree: 'Cycle ingénieur informatique',
        years: '2026',
        details: 'Conception, développement, validation et travail en équipe',
    },
]

const strengths = [
    'Développement web et mobile',
    'Analyse et qualité des données',
    'API REST et tests unitaires',
]

export default function Profile() {
    return (
        <section id="profile" className="relative py-24">
            <div className="section-shell">
                <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
                    <div className="glass-panel rounded-[2rem] p-8 md:p-10">
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600">Profil</p>
                        <h2 className="section-title mt-4">Une formation informatique, des projets concrets et une expérience en entreprise.</h2>
                        <p className="mt-6 text-base leading-8 text-slate-600 md:text-lg">
                            Issu d’une formation en informatique, je m’intéresse au développement logiciel, à la data et à l’intelligence artificielle. J’aime créer des applications utiles et transformer des données en informations exploitables.
                        </p>
                        <p className="mt-4 text-base leading-8 text-slate-600 md:text-lg">
                            Je recherche une alternance pour consolider mes acquis sur des projets concrets, avec un
                            environnement où la qualité technique et l’expérience utilisateur comptent.
                        </p>

                        <div className="mt-8 grid gap-4 sm:grid-cols-3">
                            {strengths.map((strength) => (
                                <div key={strength} className="rounded-2xl border border-slate-200 bg-white/70 p-4">
                                    <div className="mb-3 h-2 w-12 rounded-full bg-[linear-gradient(90deg,#0ea5e9_0%,#22c55e_100%)]" />
                                    <p className="text-sm leading-6 text-slate-700">{strength}</p>
                                </div>
                            ))}
                        </div>

                        <article className="mt-8 rounded-[1.5rem] border border-sky-100 bg-sky-50/70 p-6">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">Expérience professionnelle</p>
                            <h3 className="mt-2 text-xl font-bold text-slate-950">Développeur junior — Stage</h3>
                            <p className="mt-1 font-medium text-slate-700">Tilak Healthcare</p>
                            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
                                <li>Développement de routes API.</li>
                                <li>Correction de bugs côté frontend et backend.</li>
                                <li>Écriture de tests unitaires pour un algorithme métier.</li>
                            </ul>
                        </article>
                    </div>

                    <div className="relative">
                        <div className="absolute left-6 top-8 hidden h-[calc(100%-4rem)] w-px bg-[linear-gradient(180deg,#0ea5e933,#22c55e66,#0f172a1f)] md:block" />
                        <div className="space-y-5">
                            {[...education].reverse().map((item, idx) => (
                                <article
                                    key={item.degree}
                                    className="glass-panel relative rounded-[1.75rem] p-6 transition-transform duration-300 hover:-translate-y-1 md:pl-12"
                                >
                                      <div className="absolute left-5 top-8 hidden h-4 w-4 rounded-full border-4 border-sky-100 bg-sky-500 shadow-[0_0_0_10px_#0ea5e914] md:block" />
                                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                                        <div>
                                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Étape {education.length - idx}</p>
                                            <h3 className="mt-2 text-2xl font-bold text-slate-950">{item.degree}</h3>
                                            <p className="mt-1 text-base font-medium text-slate-700">{item.school}</p>
                                        </div>
                                        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
                                            {item.years}
                                        </span>
                                    </div>
                                    <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">{item.details}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}