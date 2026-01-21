import fs from 'fs';
import path from 'path';
import { Service } from './types';

const servicesDirectory = path.join(process.cwd(), 'src/content/services');

export function getServiceSlugs(): string[] {
  return fs.readdirSync(servicesDirectory).map(file => file.replace(/\.md$/, ''));
}

function parseServiceFrontmatter(frontmatter: string): Partial<Service> {
  const meta: Partial<Service> = {};
  frontmatter.split('\n').forEach(line => {
    if (line.trim() && line.includes(':')) {
      const [key, value] = line.split(':', 2);
      let parsedValue = value.trim();
      if (parsedValue.startsWith('[') && parsedValue.endsWith(']')) {
        try {
          parsedValue = JSON.parse(parsedValue);
        } catch (e) {}
      }
      meta[key.trim() as keyof Service] = parsedValue as any;
    }
  });
  return meta;
}

export function getServiceBySlug(slug: string): Service {
  const fullPath = path.join(servicesDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  const frontmatterEnd = fileContents.indexOf('---', 3);
  const frontmatter = fileContents.slice(4, frontmatterEnd);
  const content = fileContents.slice(frontmatterEnd + 4);

  const meta = parseServiceFrontmatter(frontmatter);

  return {
    slug,
    content,
    ...meta,
    title: meta.title || 'Без названия',
    description: meta.description || '',
  } as Service;
}

export function getAllServices(): Service[] {
  const slugs = getServiceSlugs();
  return slugs.map(slug => getServiceBySlug(slug));
}