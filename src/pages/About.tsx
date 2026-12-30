import SectionTitle from "../components/ui/SectionTitle"
import Card from "../components/ui/Card"


export default function AboutPage() {
    return (
        <section>
            <div className=" space-y-8 ">
                <SectionTitle
                    as="h1"
                    title="Sobre mí"
                    sizeTitle="text-4xl"
                    description="Estudiante de Ingeniería en Informática de Duoc UC, orientado al desarrollo de software, análisis de datos y gestión de
                            proyectos. Cuento con conocimientos en SQL, Python, Power BI y Excel, además de experiencia laboral en desarrollo e
                            integración de plataformas y participación transversal en proyectos tecnológicos.
                            Destaco mi capacidad analítica, responsabilidad y adaptabilidad, busco una oportunidad profesional donde pueda
                            aportar mis competencias técnicas, resolver problemas continuar creciendo profesionalmente."
                />

                <div className="border-t border-line pt-6">
                    <SectionTitle
                        title="Perfil profesional"
                        description="Ingeniero Informático con interés en el desarrollo de software, las tecnologías web y el análisis de datos."
                        sizeTitle="text-2xl"
                        weight="font-medium"
                        color="text-muted"
                    />
                </div>

                <div className=" space-y-3 border-t border-line pt-6">
                    <SectionTitle
                        title="Formación académica"
                        sizeTitle="text-2xl"
                        weight="font-medium"
                    />
                    <Card
                        title="Ingeniería en Informática - Duoc UC"
                        description="Duoc UC, Santiago, Chile / 2023 - Presente"
                    />
                </div>


                <div className="border-t border-line pt-6 space-y-3">
                    <SectionTitle
                        title="Conocimientos técnicos"
                        sizeTitle="text-2xl"
                        weight="font-medium"
                    />
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        <Card
                            title="Análisis de datos"
                            description="Python - SQL - Power BI - Excel"
                            textColor="text-primary"
                        />

                        <Card
                            title="Frontend"
                            description="React - TypeScript - Tailwind CSS"
                            textColor="text-primary"
                        />
                    </div>
                </div>

                <div className="border-t border-line pt-6 space-y-3">
                    <SectionTitle
                        title="Cursos y certificaciones"
                        sizeTitle="text-2xl"
                        weight="font-medium"
                    />

                    <div className="my-3">
                        <div className=" flex flex-col p-4 rounded-lg border border-line bg-surface space-y-2">
                            <div className="flex ">
                                <SectionTitle
                                    title=" React y TypeScript - La Guía Completa Creando +10 Proyectos"
                                    description="Udemy"
                                    sizeTitle="text-xl"
                                    weight="font-medium"
                                    color="text-muted"
                                />
                                <span className="w-fit h-fit rounded-full bg-amber-950 px-2 py-1 text-xs font-medium text-amber-500 mt-0.5 mx-2">
                                    En curso
                                </span>
                            </div>

                            <div className="flex border-t border-line pt-2">
                                <div className="border-t border-line "></div>
                                <SectionTitle
                                    title=" Claude Code 101 "
                                    description="Claude Academy"
                                    sizeTitle="text-xl"
                                    weight="font-medium"
                                    color="text-muted"
                                />
                                <span className="w-fit h-fit rounded-full bg-green-950 px-2 py-1 text-xs font-medium text-green-500 mt-0.5 mx-2">
                                    Completado
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
