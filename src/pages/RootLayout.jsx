import { useEffect, useRef } from 'react';
import {
  Outlet,
  useSubmit,
  useLoaderData,
  useLocation,
  useMatches,
  useNavigationType,
} from 'react-router-dom';

import Footer from '../components/Footer';
import Header from '../components/Header';
import { site } from '../content/site';
import { getTokenDuration } from '../utils/auth-utils';

function RootLayout() {
  const token = useLoaderData();
  const submit = useSubmit();
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const mainRef = useRef(null);
  const previousPathname = useRef(pathname);
  const matches = useMatches();
  const project = matches.find((match) => match.loaderData?.project)?.loaderData
    ?.project;
  const pageTitle = site.pageTitles[pathname.replace(/\/+$/, '') || '/'];

  const title = project?.title || pageTitle;

  useEffect(() => {
    const previousPath = previousPathname.current;
    if (previousPath === pathname) return;
    previousPathname.current = pathname;

    if (navigationType === 'POP') {
      const cards = mainRef.current?.querySelectorAll('a[data-project-card]') || [];
      const previousCard = [...cards].find(
        (card) => card.getAttribute('href') === previousPath,
      );
      if (previousCard) {
        previousCard.focus();
        return;
      }
    }

    const heading = mainRef.current?.querySelector('h1');
    if (heading) {
      heading.tabIndex = -1;
      heading.focus();
    } else {
      mainRef.current?.focus();
    }
  }, [pathname, navigationType]);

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
      <a
        href="#main-content"
        className="sr-only z-50 rounded bg-foreground font-sans text-sm font-medium text-background focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:px-4 focus:py-2"
      >
        {site.skipLinkLabel}
      </a>
      <Header />
      <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default RootLayout;
