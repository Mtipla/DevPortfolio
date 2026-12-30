import type { Project } from "../components/ui/ProjectCard";


export const projects: Project[] = [
  {
    id: 1,
    name: 'Emergen',
    repositoryName: 'EMERGEN',
    description: 'Aplicación de notificación rápida a contactos de emergencia y envío de ubicación.',
    technologies: ['React', 'TypeScript', 'Firebase'],
    label: 'Proyecto de título',
    featured: true,
  },
  {
    id: 2,
    name: 'DevPortfolio',
    description: 'Portafolio profesional desarrollado como proyecto personal de aprendizaje.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    label: 'Proyecto personal · En desarrollo',
    featured: false,
  },
]