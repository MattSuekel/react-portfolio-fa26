import { Link, useLoaderData } from 'react-router-dom';

import { site } from '../content/site';

export default function ProjectDetailPage() {
  const { project, nextProject } = useLoaderData();
  const gallery = project.gallery || [];

  return (
    <article className="flex flex-1 flex-col space-y-8">
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 sm:flex-row sm:items-start">
          <div className="max-w-xl space-y-3">
            <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">
              {project.title}
            </h1>
            <p className="text-base leading-relaxed text-muted">
              {project.description}
            </p>
          </div>

          <dl className="flex shrink-0 flex-wrap gap-8 font-sans text-sm">
            <div className="space-y-1">
              <dt className="text-xs text-muted">{site.project.yearLabel}</dt>
              <dd className="font-medium text-foreground">{project.year}</dd>
            </div>

            <div className="space-y-1">
              <dt className="text-xs text-muted">{site.project.typeLabel}</dt>
              <dd className="font-medium text-foreground">{project.type}</dd>
            </div>

            {project.linkUrl && (
              <div className="max-w-48 space-y-1">
                <dt className="text-xs text-muted">{site.project.linkLabel}</dt>
                <dd className="font-medium wrap-break-word text-foreground">
                  <a
                    href={project.linkUrl}
                    target="_blank"
                    rel="noopener"
                    className="underline underline-offset-4"
                  >
                    {project.linkText || site.project.defaultLinkText}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      {project.image && (
        <div className="overflow-hidden rounded-xl border border-border bg-surface">
          <img
            src={project.image}
            alt={project.title}
            className="max-h-152 w-full object-cover"
          />
        </div>
      )}

      {project.details && (
        <section
          tabIndex={0}
          aria-labelledby="about-project"
          className="max-w-2xl space-y-3 pt-2"
        >
          <h2 id="about-project" className="text-xl font-semibold text-foreground">
            {site.project.aboutHeading}
          </h2>
          <p className="leading-relaxed whitespace-pre-line text-muted">
            {project.details}
          </p>
        </section>
      )}

      {gallery.length > 0 && (
        <section
          tabIndex={0}
          aria-labelledby="project-gallery"
          className="space-y-5"
        >
          <div className="flex items-center justify-between gap-4">
            <h2
              id="project-gallery"
              className="text-xl font-semibold text-foreground"
            >
              {site.project.galleryHeading}
            </h2>
            <p className="font-sans text-xs text-muted">
              {gallery.length}{' '}
              {gallery.length === 1
                ? site.project.imageLabel
                : site.project.imagesLabel}
            </p>
          </div>

          <div className="columns-1 gap-5 sm:columns-2 md:columns-3">
            {gallery.map((image, index) => (
              <a
                key={`${image}-${index}`}
                href={image}
                target="_blank"
                rel="noopener"
                aria-label={`${project.title} — ${site.project.imageLabel} ${index + 1}: ${site.project.openImageLabel}`}
                className="group mb-5 block break-inside-avoid rounded-lg"
              >
                <img
                  src={image}
                  alt={`${project.title} — ${site.project.imageLabel} ${index + 1}`}
                  loading="lazy"
                  className="w-full rounded-lg transition-opacity group-hover:opacity-80 group-focus-visible:opacity-80"
                />
              </a>
            ))}
          </div>
        </section>
      )}

      {nextProject && (
        <div className="mt-auto border-t border-border pt-8">
          <Link
            to={`/projects/${nextProject.id}`}
            className="group inline-block space-y-3"
          >
            <span className="block font-sans text-xs text-muted">
              {site.project.nextLabel}
            </span>
            <p className="text-xl font-medium text-foreground transition-colors group-hover:text-accent">
              {nextProject.title}
            </p>
          </Link>
        </div>
      )}
    </article>
  );
}

export async function loader({ params }) {
  const id = params.projectId;
  const response = await fetch(
    'https://react-db-2fda0-default-rtdb.firebaseio.com/portfolio/projects.json',
  );

  if (!response.ok) {
    throw new Response(
      JSON.stringify({ message: 'could not get project details' }),
      { status: 500 },
    );
  }

  const responseData = await response.json();
  const loadedProjects = [];

  for (const key in responseData) {
    loadedProjects.push({
      id: key,
      ...responseData[key],
    });
  }

  const currentIndex = loadedProjects.findIndex((p) => p.id === id);

  if (currentIndex === -1) {
    throw new Response(JSON.stringify({ message: 'project not found' }), {
      status: 404,
    });
  }

  const project = loadedProjects[currentIndex];
  const nextProject =
    loadedProjects.length > 1
      ? loadedProjects[(currentIndex + 1) % loadedProjects.length]
      : null;

  return {
    project,
    nextProject,
  };
}
