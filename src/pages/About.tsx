import SkillBar from '@/components/skills/SkillBar';
import styles from './About.module.css';

const skills = [
  { name: 'React / Next.js', level: 95 },
  { name: 'TypeScript', level: 90 },
  { name: 'Node.js / Express', level: 85 },
  { name: 'PostgreSQL / Supabase', level: 80 },
  { name: 'Docker / DevOps', level: 75 },
  { name: 'GraphQL', level: 70 },
];

const experiences = [
  {
    role: 'Senior Full-Stack Developer',
    company: 'TechCorp Inc.',
    period: '2022 – Present',
    description: 'Led development of a real-time SaaS platform serving 50k+ users. Architected microservices, improved performance by 40%, and mentored junior devs.',
  },
  {
    role: 'Full-Stack Developer',
    company: 'Startup Studio',
    period: '2020 – 2022',
    description: 'Built 10+ MVPs for early-stage startups. Worked closely with founders, designed APIs, and delivered products on tight timelines.',
  },
  {
    role: 'Frontend Developer',
    company: 'Agency XYZ',
    period: '2019 – 2020',
    description: 'Developed high-conversion landing pages and e-commerce storefronts for multiple brands, focusing on performance and accessibility.',
  },
];

export default function About() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <div className={styles.avatarWrapper}>
            <div className={styles.avatar}>
              <span className={styles.avatarInitials}>AJ</span>
            </div>
            <div className={styles.avatarGlow} />
          </div>
          <div className={styles.introText}>
            <h1 className={styles.name}>Alex Johnson</h1>
            <p className={styles.subtitle}>Full-Stack Developer · Open Source Enthusiast · Coffee Addict</p>
            <p className={styles.bio}>
              I'm a passionate full-stack developer with 5+ years of experience building production-grade web
              applications. I love turning complex problems into elegant, user-friendly solutions.
            </p>
            <p className={styles.bio}>
              When I'm not coding, you'll find me contributing to open source, writing technical blogs, or
              exploring the latest advancements in AI and distributed systems.
            </p>
          </div>
        </div>

        <div className={styles.grid}>
          {/* Skills */}
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Skills</h2>
            <div className={styles.skillList}>
              {skills.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Experience</h2>
            <div className={styles.timeline}>
              {experiences.map((exp) => (
                <div key={exp.role} className={styles.timelineItem}>
                  <div className={styles.timelineDot} />
                  <div className={styles.timelineContent}>
                    <div className={styles.timelineHeader}>
                      <h3 className={styles.role}>{exp.role}</h3>
                      <span className={styles.period}>{exp.period}</span>
                    </div>
                    <p className={styles.company}>{exp.company}</p>
                    <p className={styles.timelineDesc}>{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
