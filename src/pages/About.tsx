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

                <div className="border-t border-line pt-6 space-y-3">
                    <SectionTitle
                        title="Perfil profesional"
                        description=" Ingeniero(a) en Informática capacitado para realizar labores 
                                    de levantamiento y análisis de requerimientos, desarrollo, adaptación y/o integración 
                                    de sistemas computacionales, integración de tecnologías de información, desarrollo de 
                                    soluciones tecnológicas, seguridad de sistemas computacionales, aseguramiento de la calidad 
                                    del software, gestión de proyectos informáticos y gestión de la información, servicios de 
                                    soporte, utilizando diversas técnicas, entornos de operación, lenguajes de programación y 
                                    tecnologías.
                                    
                                    
                                    "
                        sizeTitle="text-2xl"
                        weight="font-medium"
                        color="text-muted"
                    />

                    <div className="grid gap-3 md:grid-cols-2">
                        <Card
                            title="Desarrollo de software"
                            description="Diseño e integro sistemas que se adaptan a las necesidades del negocio. Escribo código fácil de mantener, realizo pruebas y corrijo vulnerabilidades."
                            textColor="text-primary"
                        />
                        <Card
                            title="Gestión y análisis de datos"
                            description="Diseño modelos de datos que pueden crecer con el proyecto. Uso SQL y Python para consultar y transformar datos, y aplico estadística descriptiva para identificar tendencias."
                            textColor="text-primary"
                        />
                        <Card
                            title="Proyectos y automatización"
                            description="Analizo cómo trabaja un equipo para detectar tareas repetitivas. Comparo alternativas de automatización y participo en la planificación e implementación de la solución."
                            textColor="text-primary"
                        />
                        <Card
                            title="Comunicación y resolución de problemas"
                            description="Divido problemas complejos en pasos concretos y explico las opciones en lenguaje claro. Puedo comunicarme en inglés a nivel intermedio en contextos laborales y técnicos."
                            textColor="text-primary"
                        />
                    </div>
                </div>


                <div className="border-t border-line pt-6 space-y-3">
                    <SectionTitle
                        title="Conocimientos técnicos"
                        sizeTitle="text-2xl"
                        weight="font-medium"
                    />
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        <Card
                            title="Análisis de datos y BI"
                            description="Power BI, Excel y Python."
                            textColor="text-primary"
                        />

                        <Card
                            title="Bases de datos"
                            description="SQL, PostgreSQL, Oracle SQL y modelamiento de datos."
                            textColor="text-primary"
                        />

                        <Card
                            title="Especialidades y gestión"
                            description="Ingeniería de Software, Calidad de Software, Integración de Plataformas, BPM y Scrum."
                            textColor="text-primary"
                        />

                        <Card
                            title="Desarrollo e integración"
                            description="Java, JavaScript, TypeScript, HTML, CSS, Node.js, NestJS, Django, React y APIs REST."
                            textColor="text-primary"
                        />
                    </div>
                    <Card
                        title="Herramientas y plataformas"
                        description="Git, GitHub, Docker, Postman, Firebase, Supabase y ClickUp."
                        textColor="text-primary"
                    />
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
                                <span className="w-fit h-fit rounded-full bg-green-950 px-2 py-1 text-xs font-medium text-green-500 mt-0.5 mx-2">
                                    Completado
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


                            <div className="flex border-t border-line pt-2">
                                <div className="border-t border-line "></div>
                                <SectionTitle
                                    title=" Excel – Nivel Intermedio "
                                    description=" Santander Open Academy"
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
