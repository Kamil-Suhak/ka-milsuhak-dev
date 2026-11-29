import {useEffect} from 'react';
import {AboutView} from './components/AboutView';
import {BlogIndexView, BlogPostView} from './components/BlogView';
import {HomeView} from './components/HomeView';
import {Navbar} from './components/Navbar';
import {ProjectDetailView, ProjectsIndexView} from './components/ProjectsView';
import {ESSAYS} from './data/essays';
import {PROJECTS} from './data/projects';
import {SITE_PROFILE} from './data/site';
import {routeToPath, useRoute} from './lib/router';

function setMetaTag(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.content = content;
  }
}

export default function App() {
  const {route, navigate} = useRoute();

  // Keyboard Escape returns from detail views to their parent index
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (route.view === 'blog-post') {
        navigate({view: 'blog'});
      } else if (route.view === 'project-detail') {
        navigate({view: 'projects'});
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [route, navigate]);

  // Synchronize document title & OpenGraph meta tags per route
  useEffect(() => {
    let title = `${SITE_PROFILE.wordmark} — ${SITE_PROFILE.domain}`;
    let description = SITE_PROFILE.bio;
    let ogImage = '/og/default.svg';

    switch (route.view) {
      case 'projects':
        title = `projects — ${SITE_PROFILE.wordmark}`;
        description = 'Public software repositories, systems utilities, apps, and web projects.';
        break;
      case 'project-detail': {
        const project = PROJECTS.find((p) => p.slug === route.slug);
        title = project
          ? `${project.name} — ${SITE_PROFILE.wordmark}`
          : `projects — ${SITE_PROFILE.wordmark}`;
        description = project ? project.tagline : description;
        break;
      }
      case 'blog':
        title = `${SITE_PROFILE.blogName} — ${SITE_PROFILE.wordmark}`;
        description = SITE_PROFILE.blogTagline;
        break;
      case 'blog-post': {
        const essay = ESSAYS.find((e) => e.slug === route.slug);
        title = essay
          ? `${essay.title} — ${SITE_PROFILE.blogName}`
          : `${SITE_PROFILE.blogName} — ${SITE_PROFILE.wordmark}`;
        description = essay ? essay.subtitle : SITE_PROFILE.blogTagline;
        ogImage = essay ? essay.ogImage : '/og/default.svg';
        break;
      }
      case 'about':
        title = `about — ${SITE_PROFILE.wordmark}`;
        description = SITE_PROFILE.about.statement;
        break;
    }

    const canonicalUrl = `https://${SITE_PROFILE.domain}${routeToPath(route)}`;
    const absoluteOgImage = `https://${SITE_PROFILE.domain}${ogImage}`;

    document.title = title;
    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.href = canonicalUrl;
    }
    setMetaTag('meta[name="description"]', description);
    setMetaTag('meta[property="og:url"]', canonicalUrl);
    setMetaTag('meta[property="og:title"]', title);
    setMetaTag('meta[property="og:description"]', description);
    setMetaTag('meta[property="og:image"]', absoluteOgImage);
    setMetaTag('meta[name="twitter:image"]', absoluteOgImage);
  }, [route]);

  return (
    <div className="min-h-screen bg-[#141418] text-[#d5d6db] flex flex-col">
      <Navbar route={route} onNavigate={navigate} />

      <div className="flex-1">
        {route.view === 'home' && <HomeView onNavigate={navigate} />}
        {route.view === 'projects' && <ProjectsIndexView onNavigate={navigate} />}
        {route.view === 'project-detail' && (
          <ProjectDetailView slug={route.slug} onNavigate={navigate} />
        )}
        {route.view === 'blog' && <BlogIndexView onNavigate={navigate} />}
        {route.view === 'blog-post' && <BlogPostView slug={route.slug} onNavigate={navigate} />}
        {route.view === 'about' && <AboutView />}
      </div>
    </div>
  );
}
