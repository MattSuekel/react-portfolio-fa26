import { useEffect, useRef } from 'react';
import { Link, useLocation, useRouteError } from 'react-router-dom';

import { site } from '../content/site';

function ErrorPage() {
  const error = useRouteError();
  const { pathname } = useLocation();
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, [pathname]);

  let title = site.error.heading;
  let message = site.error.message;

  if (error.status === 500) {
    title = site.error.serverHeading;
    message = site.error.serverMessage;
  }

  if (error.status === 404) {
    title = site.error.notFoundHeading;
    message = site.error.notFoundMessage;
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">
      <title>{`${title} | ${site.name}`}</title>
      <meta name="description" content={message} />
      <h1 ref={headingRef} tabIndex={-1} className="text-4xl font-semibold">
        {title}
      </h1>

      <p className="text-muted">{message}</p>

      <Link
        to="/"
        className="inline-block font-sans text-sm underline underline-offset-4"
      >
        {site.error.homeLabel}
      </Link>
    </main>
  );
}

export default ErrorPage;
