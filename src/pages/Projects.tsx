import { useState } from 'react';
import ProjectCard from '@/components/project/ProjectCard';
import { Project } from '@/types';
import styles from './Projects.module.css';

const projects: Project[] = [
  {
    id: 1,
    title: 'SaaS Dashboard',
    description: 'A real-time analytics dashboard for SaaS products with dark mode, charts, and role-based access control.',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    description: 'Full-featured e-commerce store with cart, payments via Stripe, and admin panel for inventory management.',
    tags: ['Next.js', 'Prisma', 'Stripe', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'AI Chat Application',
    description: 'Conversational AI app powered by OpenAI with streaming, multi-session support, and markdown rendering.',
    tags: ['React', 'OpenAI', 'WebSockets', 'Redis'],
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&h=400&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    id: 4,
    title: 'Task Management Tool',
    description: 'Kanban-style task manager with drag-and-drop, team collaboration, and real-time sync via WebSockets.',
    tags: ['Vue.js', 'Express', 'Socket.io', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    id: 5,
    title: 'DevOps Pipeline Dashboard',
    description: 'Monitoring dashboard for CI/CD pipelines with deployment tracking, alerts, and performance metrics.',
    tags: ['React', 'Docker', 'Kubernetes', 'Grafana'],
    image: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=600&h=400&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 6,
    title: 'Social Media Scheduler',
    description: 'Schedule and analyze posts across multiple social media platforms with AI-powered caption suggestions.',
    tags: ['Next.js', 'tRPC', 'Prisma', 'OpenAI'],
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
];

const allTags = Array.from(new Set(projects.flatMap((p) => p.tags)));

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.tags.includes(activeFilter));

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.pageHeader}>
          <h1 className={styles.title}>My Projects</h1>
          <p className={styles.subtitle}>
            A collection of things I've built — from SaaS products to open source tools.
          </p>
        </div>

        {/* Filter */}
        <div className={styles.filters}>
          <button
            className={activeFilter === 'All' ? styles.filterActive : styles.filterBtn}
            onClick={() => setActiveFilter('All')}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              className={activeFilter === tag ? styles.filterActive : styles.filterBtn}
              onClick={() => setActiveFilter(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
