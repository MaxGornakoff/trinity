import fs from 'fs';
import path from 'path';
import { Project } from './types';

const projectsDirectory = path.join(process.cwd(), 'src/content/projects');

export function getProjectSlugs(): string[] {
  return fs.readdirSync(projectsDirectory).map((fileName) => fileName.replace(/\.md$/, ''));
}

function parseFrontmatter(frontmatter: string): Partial<Project> {
  const meta: Partial<Project> = {};
  frontmatter.split('\n').forEach(line => {
    if (line.trim() && line.includes(':')) {
      const [key, value] = line.split(':', 2);
      let parsedValue = value.trim();
      if (parsedValue.startsWith('[') && parsedValue.endsWith(']')) {
        try {
          parsedValue = JSON.parse(parsedValue);
        } catch (e) {
          // оставляем строку
        }
      }
      meta[key.trim() as keyof Project] = parsedValue as any;
    }
  });
  return meta;
}

export function getProjectBySlug(slug: string): Project {
  const fullPath = path.join(projectsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  const frontmatterEnd = fileContents.indexOf('---', 3);
  const frontmatter = fileContents.slice(4, frontmatterEnd);
  const content = fileContents.slice(frontmatterEnd + 4);

  const meta = parseFrontmatter(frontmatter);

  return {
    slug,
    content,
    ...meta,
    title: meta.title || 'Без названия',
    date: meta.date || '',
    tech: Array.isArray(meta.tech) ? meta.tech : [],
  } as Project;
}

export function getAllProjects(): Project[] {
  const slugs = getProjectSlugs();
  return slugs
    .map(slug => getProjectBySlug(slug))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}