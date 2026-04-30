import { ArrowRight, Download, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '@/components/ui/Button';
import styles from './Home.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.container}>
          <div className={styles.badge}>
            <Sparkles size={14} />
            <span>Available for work</span>
          </div>
          <h1 className={styles.heading}>
            Hi, I'm <span className={styles.nameHighlight}>Alex Johnson</span>
            <br />
            <span className={styles.role}>Full-Stack Developer</span>
          </h1>
          <p className={styles.tagline}>
            I craft beautiful, performant web experiences using modern technologies.
            Passionate about clean code, great UX, and scalable architecture.
          </p>
          <div className={styles.actions}>
            <Link to="/projects">
              <Button size="lg">
                View My Work <ArrowRight size={18} />
              </Button>
            </Link>
            <Button variant="outline" size="lg" href="#">
              Download CV <Download size={18} />
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.stats}>
        <div className={styles.statsContainer}>
          {[
            { label: 'Years Experience', value: '5+' },
            { label: 'Projects Completed', value: '40+' },
            { label: 'Happy Clients', value: '30+' },
            { label: 'Open Source Contributions', value: '100+' },
          ].map((stat) => (
            <div key={stat.label} className={styles.statItem}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Tools */}
      <section className={styles.tools}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Tech I Work With</h2>
          <div className={styles.toolGrid}>
            {['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'GraphQL', 'Next.js'].map((tech) => (
              <div key={tech} className={styles.toolChip}>{tech}</div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
