import styles from './SkillBar.module.css';

type SkillBarProps = {
  name: string;
  level: number;
};

export default function SkillBar({ name, level }: SkillBarProps) {
  return (
    <div className={styles.skillBar}>
      <div className={styles.labelRow}>
        <span className={styles.name}>{name}</span>
        <span className={styles.level}>{level}%</span>
      </div>
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${level}%` }} />
      </div>
    </div>
  );
}
