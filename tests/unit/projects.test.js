import { describe, expect, it } from 'vitest';
import { projects } from '../../src/data/projects.js';
import { getFeaturedProjects, getPublishedProjects } from '../../src/js/project-renderer.js';

describe('project selection', () => {
  it('returns only published featured projects in configured order', () => {
    const input = [
      { slug: 'b', published: true, featured: true, order: 2 },
      { slug: 'hidden', published: false, featured: true, order: 0 },
      { slug: 'a', published: true, featured: true, order: 1 }
    ];

    expect(getFeaturedProjects(input).map(({ slug }) => slug)).toEqual(['a', 'b']);
  });

  it('returns all published projects in configured order without mutating the source', () => {
    const input = [
      { slug: 'later', published: true, order: 2 },
      { slug: 'first', published: true, order: 1 },
      { slug: 'draft', published: false, order: 0 }
    ];

    expect(getPublishedProjects(input).map(({ slug }) => slug)).toEqual(['first', 'later']);
    expect(input.map(({ slug }) => slug)).toEqual(['later', 'first', 'draft']);
  });

  it('keeps YouTube unpublished while featuring Lumière and Burberry', () => {
    const bySlug = Object.fromEntries(projects.map((project) => [project.slug, project]));

    expect(bySlug['youtube-shorts'].published).toBe(false);
    expect(getFeaturedProjects(projects).map(({ slug }) => slug))
      .toEqual(['lumiere', 'burberry-redesign']);
  });
});
