import { useEffect } from 'react';
import {
  Outlet,
  useSubmit,
  useLoaderData,
  useLocation,
  useMatches,
} from 'react-router-dom';

import Footer from '../components/Footer';
import Header from '../components/Header';
import { site } from '../content/site';
import { getTokenDuration } from '../utils/auth-utils';

function RootLayout() {
  const token = useLoaderData();
  const submit = useSubmit();
  const { pathname } = useLocation();
  const matches = useMatches();
  const project = matches.find((match) => match.loaderData?.project)?.loaderData
    ?.project;
  const pageTitle = site.pageTitles[pathname.replace(/\/+$/, '') || '/'];

  const title = project?.title || pageTitle;

  useEffect(() => {
    if (!token) return;

    if (token === 'EXPIRED') {
      submit(null, { action: '/logout', method: 'post' });
      return;
    }

    const tokenDuration = getTokenDuration();

    setTimeout(() => {
      submit(null, { action: '/logout', method: 'post' });
    }, tokenDuration);
  }, [token, submit]);

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-1 flex-col px-6 py-8">
      <title>{title ? `${title} | ${site.name}` : site.name}</title>
      <meta name="description" content={project?.description || site.description} />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default RootLayout;
