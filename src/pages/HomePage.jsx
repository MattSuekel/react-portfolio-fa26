import { Link, useLoaderData } from 'react-router-dom';

import ProjectCard from '../components/ProjectCard';
import { site } from '../content/site';

function HomePage() {
  const projects = useLoaderData();
  const homeProjects = projects.filter((project) => project.home);

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-7 lg:gap-20">
      <div className="min-w-0 space-y-20 lg:col-span-4">
        <section className="space-y-5">
          <h1 className="text-2xl font-semibold text-foreground">
            {site.home.heading}
          </h1>

          {site.home.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-foreground">
              {paragraph}
            </p>
          ))}
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold">{site.home.projectsHeading}</h2>

            <Link
              to="projects"
              className="font-sans text-sm text-muted hover:text-foreground"
            >
              {site.home.viewAllLabel}
            </Link>
          </div>

          <div className="columns-1 gap-5 sm:columns-2">
            {homeProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      </div>

      <aside className="hidden lg:col-span-3 lg:block">
        <div className="sticky top-8">
          <img
            src={site.portrait.src}
            alt={site.portrait.alt}
            className="h-picture w-full rounded-xl object-cover"
          />
        </div>
      </aside>
    </div>
  );
}

export default HomePage;

export async function loader() {
  const response = await fetch(
    'https://react-db-2fda0-default-rtdb.firebaseio.com/portfolio/projects.json',
  );

  if (!response.ok) {
    throw new Response(JSON.stringify({ message: 'could not fetch projects' }), {
      status: 500,
    });
  }

  const responseData = await response.json();
  const loadedProjects = [];

  for (const key in responseData) {
    loadedProjects.push({
      id: key,
      ...responseData[key],
    });
  }

  return loadedProjects;
}
