import type { Project } from '../types/content'

export const projects: Project[] = [
  {
    slug: 'gestor-de-inventario',
    title: '[PLACEHOLDER] Gestor de inventario',
    summary:
      '[PLACEHOLDER] Aplicación para controlar el stock de una tienda en tiempo real.',
    description: [
      '[PLACEHOLDER] Contexto: qué problema tenía el cliente o el equipo y por qué hacía falta este proyecto.',
      '[PLACEHOLDER] Solución: cómo se planteó la arquitectura y qué partes construiste.',
      '[PLACEHOLDER] Resultado: qué cambió después de lanzarlo.',
    ],
    role: '[PLACEHOLDER] Desarrollo full stack: API, base de datos e interfaz.',
    year: 2025,
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    highlights: [
      '[PLACEHOLDER] Decisión técnica relevante y por qué se tomó.',
      '[PLACEHOLDER] Logro medible, p. ej. tiempo de carga reducido a la mitad.',
    ],
    image: '/images/projects/gestor-de-inventario.svg',
    repoUrl: 'https://github.com/placeholder/gestor-de-inventario',
    demoUrl: 'https://example.com',
    featured: true,
  },
  {
    slug: 'plataforma-de-reservas',
    title: '[PLACEHOLDER] Plataforma de reservas',
    summary:
      '[PLACEHOLDER] Sistema de citas online con pagos y recordatorios por correo.',
    description: [
      '[PLACEHOLDER] Contexto: qué problema tenía el cliente o el equipo y por qué hacía falta este proyecto.',
      '[PLACEHOLDER] Solución: cómo se planteó la arquitectura y qué partes construiste.',
    ],
    role: '[PLACEHOLDER] Backend y despliegue.',
    year: 2024,
    stack: ['Next.js', 'Express', 'MongoDB', 'Docker'],
    highlights: [
      '[PLACEHOLDER] Decisión técnica relevante y por qué se tomó.',
      '[PLACEHOLDER] Integración con un servicio externo de pagos.',
    ],
    image: '/images/projects/plataforma-de-reservas.svg',
    repoUrl: 'https://github.com/placeholder/plataforma-de-reservas',
    featured: true,
  },
  {
    slug: 'panel-de-metricas',
    title: '[PLACEHOLDER] Panel de métricas',
    summary:
      '[PLACEHOLDER] Dashboard interno que reúne datos de ventas de varias fuentes.',
    description: [
      '[PLACEHOLDER] Contexto: qué problema tenía el cliente o el equipo y por qué hacía falta este proyecto.',
      '[PLACEHOLDER] Solución: cómo se planteó la arquitectura y qué partes construiste.',
    ],
    role: '[PLACEHOLDER] Frontend y diseño de la API de datos.',
    year: 2024,
    stack: ['React', 'Python', 'FastAPI', 'Redis'],
    highlights: ['[PLACEHOLDER] Logro medible del proyecto.'],
    image: '/images/projects/panel-de-metricas.svg',
    demoUrl: 'https://example.com',
    featured: true,
  },
  {
    slug: 'cli-de-despliegue',
    title: '[PLACEHOLDER] CLI de despliegue',
    summary:
      '[PLACEHOLDER] Herramienta de línea de comandos para automatizar despliegues.',
    description: [
      '[PLACEHOLDER] Proyecto no destacado: no aparece en la home, solo en su página de detalle.',
    ],
    role: '[PLACEHOLDER] Proyecto personal.',
    year: 2023,
    stack: ['Go', 'GitHub Actions'],
    highlights: ['[PLACEHOLDER] Qué aprendiste construyéndolo.'],
    image: '/images/projects/cli-de-despliegue.svg',
    repoUrl: 'https://github.com/placeholder/cli-de-despliegue',
    featured: false,
  },
]
