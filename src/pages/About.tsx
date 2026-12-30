import SectionTitle from "../components/ui/SectionTitle"
import Card from "../components/ui/Card"


export default function AboutPage() {

    const courses = [
        {
            name: 'React y TypeScript - La Guía Completa Creando +10 Proyectos',
            institution: 'Udemy',
            status: 'Completado',
        },
        {
            name: 'Claude Code 101',
            institution: 'Claude Academy',
            status: 'Completado',
        },
        {
            name: 'Excel – Nivel Intermedio',
            institution: 'Santander Open Academy',
            status: 'Completado',
        },]

        
    return (
        <section>
            <div className=" space-y-8 ">
                <SectionTitle
                    as="h1"
                    title="Sobre mí"
                    sizeTitle="text-4xl"
                    description="Estudiante de Ingeniería en Informática de Duoc UC, orientado al desarrollo de software, 
                    el análisis de datos y la gestión de proyectos. Cuento con conocimientos en SQL, Python, Power BI y Excel,
                    además de experiencia en desarrollo e integración de plataformas y participación en proyectos tecnológicos.
                    Destaco por mi capacidad analítica, responsabilidad y adaptabilidad. Busco una oportunidad profesional 
                    donde pueda aportar mis competencias técnicas, resolver problemas y continuar creciendo profesionalmente."
                />

                <div className="border-t border-line pt-6 space-y-3">
                    <SectionTitle
                        title="Perfil profesional"
                        description=" Mi formación combina conocimientos en desarrollo de software, análisis de datos, 
                        integración de sistemas y gestión de proyectos tecnológicos. 
                        Me interesa aplicar estas competencias para resolver problemas reales, optimizar procesos y 
                        desarrollar soluciones que aporten valor.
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
                        <div className="divide-y divide-line rounded-lg border border-line bg-surface p-4">
                            {courses.map((course) => (
                                <div
                                    key={course.name}
                                    className="flex flex-wrap items-start gap-2 py-3 first:pt-0 last:pb-0"
                                >
                                    <SectionTitle
                                        as="h3"
                                        title={course.name}
                                        description={course.institution}
                                        sizeTitle="text-xl"
                                        weight="font-medium"
                                        color="text-muted"
                                    />

                                    <span className="w-fit rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-foreground">
                                        {course.status}
                                    </span>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
 
        </section >
    )
}
