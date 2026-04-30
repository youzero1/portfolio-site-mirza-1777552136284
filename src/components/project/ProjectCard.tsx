import { ExternalLink, Github } from 'lucide-react';
import Tag from '@/components/ui/Tag';
import { Project } from '@/types';
import styles from './ProjectCard.module.css';

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={project.image} alt={project.title} className={styles.image} />
        <div className={styles.overlay}>
          <div className={styles.overlayLinks}>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.overlayLink}>
                <ExternalLink size={20} />
                <span>Live</span>
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.overlayLink}>
                <Github size={20} />
                <span>Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
      </div>
    </article>
  );
}
