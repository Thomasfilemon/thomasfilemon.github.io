import { getCollection } from 'astro:content';
export async function publishedProjects() {
  const entries = await getCollection('projects');
  const keys = new Set<string>();
  for (const {data} of entries) {
    const key = data.language + '/' + data.slug;
    if (keys.has(key)) throw new Error('Duplicate project: ' + key);
    keys.add(key);
  }
  const published = entries.filter(entry => entry.data.published);
  for (const {data} of published) {
    const other = data.language === 'en' ? 'id' : 'en';
    if (!published.some(entry => entry.data.language === other && entry.data.slug === data.slug)) {
      throw new Error('Missing published translation: ' + other + '/' + data.slug);
    }
  }
  return published;
}
