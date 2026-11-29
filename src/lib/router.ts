import {useCallback, useEffect, useState} from 'react';

export type Route =
  | {view: 'home'}
  | {view: 'projects'}
  | {view: 'project-detail'; slug: string}
  | {view: 'blog'}
  | {view: 'blog-post'; slug: string}
  | {view: 'about'};

function parsePath(rawPath: string): Route {
  const cleaned = rawPath.replace(/^#/, '').replace(/\/+$/, '') || '/';
  const parts = cleaned.split('/').filter(Boolean);

  if (parts.length === 0) {
    return {view: 'home'};
  }
  if (parts[0] === 'projects') {
    if (parts[1]) {
      return {view: 'project-detail', slug: decodeURIComponent(parts[1])};
    }
    return {view: 'projects'};
  }
  if (parts[0] === 'blog') {
    if (parts[1]) {
      return {view: 'blog-post', slug: decodeURIComponent(parts[1])};
    }
    return {view: 'blog'};
  }
  if (parts[0] === 'about' || parts[0] === 'colophon') {
    return {view: 'about'};
  }

  return {view: 'home'};
}

export function routeToPath(route: Route): string {
  switch (route.view) {
    case 'home':
      return '/';
    case 'projects':
      return '/projects';
    case 'project-detail':
      return `/projects/${encodeURIComponent(route.slug)}`;
    case 'blog':
      return '/blog';
    case 'blog-post':
      return `/blog/${encodeURIComponent(route.slug)}`;
    case 'about':
      return '/about';
  }
}

function getInitialRoute(): Route {
  if (typeof window === 'undefined') return {view: 'home'};
  // Support legacy #/... links gracefully by normalizing to clean path URLs
  if (window.location.hash.startsWith('#/')) {
    const parsed = parsePath(window.location.hash);
    const cleanPath = routeToPath(parsed);
    window.history.replaceState(null, '', cleanPath);
    return parsed;
  }
  return parsePath(window.location.pathname);
}

export function useRoute() {
  const [route, setRoute] = useState<Route>(getInitialRoute);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePath(window.location.pathname));
      window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((next: Route) => {
    const targetPath = routeToPath(next);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setRoute(next);
    window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
  }, []);

  return {route, navigate};
}
