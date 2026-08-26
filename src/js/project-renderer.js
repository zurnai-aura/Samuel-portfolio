function byConfiguredOrder(first, second) {
  return first.order - second.order;
}

export function getPublishedProjects(projectList) {
  return projectList.filter(({ published }) => published).toSorted(byConfiguredOrder);
}

export function getFeaturedProjects(projectList) {
  return getPublishedProjects(projectList).filter(({ featured }) => featured);
}

function createMedia(documentRoot, project, copy) {
  if (!project.media) {
    const placeholder = documentRoot.createElement('div');
    placeholder.className = 'project-card__media project-card__media--placeholder';
    placeholder.setAttribute('role', 'img');
    placeholder.setAttribute('aria-label', copy.alt);
    placeholder.setAttribute('data-project-mark', project.slug.slice(0, 1).toUpperCase());
    return placeholder;
  }

  const image = documentRoot.createElement('img');
  image.className = 'project-card__media';
  image.src = project.media.src;
  image.alt = copy.alt;
  image.width = project.media.width;
  image.height = project.media.height;
  image.loading = 'lazy';
  return image;
}

export function renderProjectCards({ container, projects: projectList, locale = 'en' }) {
  const documentRoot = container.ownerDocument;
  const fragment = documentRoot.createDocumentFragment();

  projectList.forEach((project, index) => {
    const copy = project.copy[locale] ?? project.copy.en;
    const disciplines = project.disciplines[locale] ?? project.disciplines.en;
    const article = documentRoot.createElement('article');
    const link = documentRoot.createElement('a');

    article.className = 'project-card';
    article.dataset.projectCard = project.slug;
    article.style.setProperty('--project-index', index);
    link.className = 'project-card__link';
    link.href = project.href;

    const mediaFrame = documentRoot.createElement('div');
    mediaFrame.className = 'project-card__media-frame';
    mediaFrame.append(createMedia(documentRoot, project, copy));

    const content = documentRoot.createElement('div');
    content.className = 'project-card__content';

    const discipline = documentRoot.createElement('p');
    discipline.className = 'project-card__discipline';
    discipline.textContent = disciplines.join(' · ');

    const title = documentRoot.createElement('h3');
    title.textContent = copy.title;

    const summary = documentRoot.createElement('p');
    summary.className = 'project-card__summary';
    summary.textContent = copy.summary;

    const action = documentRoot.createElement('span');
    action.className = 'project-card__action';
    action.textContent = copy.action;

    content.append(discipline, title, summary, action);
    link.append(mediaFrame, content);
    article.append(link);
    fragment.append(article);
  });

  container.dataset.projectCount = String(projectList.length);
  container.replaceChildren(fragment);
}
