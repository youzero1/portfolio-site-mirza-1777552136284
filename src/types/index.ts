export type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
};

export type Skill = {
  name: string;
  level: number;
  category: string;
};

export type NavLink = {
  label: string;
  href: string;
};
