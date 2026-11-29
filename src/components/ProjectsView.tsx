import {useMemo, useState} from 'react';
import {ArrowLeft, ArrowUpRight} from 'lucide-react';
import {
  PROJECTS,
  ProjectCategory,
  ProjectEntry,
  USE_FEATURED_PROJECTS_LAYOUT,
} from '../data/projects';
import {Route, routeToPath} from '../lib/router';
import {ProjectDiagram} from './ProjectDiagram';

interface ProjectsIndexProps {
  onNavigate: (route: Route) => void;
}

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Systems & CLI',
  'Apps',
  'Web',
  'ML & Data',
];

function ProjectCard({
  project,
  onNavigate,
}: {
  project: ProjectEntry;
  onNavigate: (route: Route) => void;
}) {
  return (
    <article className="group flex flex-col border border-[#464349]/55 rounded-lg bg-[#1b1a20]/60 hover:border-[#707587] hover:bg-[#1b1a20] transition-colors duration-150 overflow-hidden">
      <a
        href={routeToPath({view: 'project-detail', slug: project.slug})}
        onClick={(e) => {
          e.preventDefault();
          onNavigate({view: 'project-detail', slug: project.slug});
        }}
        className="flex flex-col flex-1 focus-visible:outline-offset-[-2px]"
      >
        <div className="aspect-[21/10] w-full border-b border-[#464349]/45 overflow-hidden bg-[#18171c]">
          <ProjectDiagram
            kind={project.diagram}
            className="transition-transform duration-200 ease-out group-hover:scale-[1.015]"
          />
        </div>

        <div className="p-6 flex flex-col flex-1 justify-between">
          <div>
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-semibold tracking-tight text-[#d5d6db] group-hover:text-white transition-colors">
                {project.name}
              </h3>
              <ArrowUpRight
                className="w-4 h-4 text-[#5a5c6b] group-hover:text-[#d5d6db] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150 shrink-0"
                aria-hidden="true"
              />
            </div>

            <p className="mt-1.5 text-xs text-[#8c8b94] tabular-nums">
              <span className="font-mono">{project.year}</span>
              <span className="mx-1.5 text-[#5a5c6b]" aria-hidden="true">
                ·
              </span>
              <span>{project.category}</span>
              <span className="mx-1.5 text-[#5a5c6b]" aria-hidden="true">
                ·
              </span>
              <span>{project.status}</span>
            </p>

            <p className="mt-4 text-sm leading-[1.68] text-[#8c8b94]">{project.summary}</p>
          </div>

          <p className="mt-6 pt-4 border-t border-[#464349]/40 text-xs text-[#707587]">
            {project.stack.join(' · ')}
          </p>
        </div>
      </a>
    </article>
  );
}

export function ProjectsIndexView({onNavigate}: ProjectsIndexProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [useFeaturedLayout, setUseFeaturedLayout] = useState<boolean>(USE_FEATURED_PROJECTS_LAYOUT);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const showSplitView = useFeaturedLayout && selectedCategory === 'All';
  const featuredProjects = useMemo(
    () => filteredProjects.filter((project) => project.featured),
    [filteredProjects],
  );
  const archiveProjects = useMemo(
    () => filteredProjects.filter((project) => !project.featured),
    [filteredProjects],
  );

  return (
    <main className="view-enter mx-auto max-w-4xl px-6 sm:px-10 py-16 sm:py-24">
      <header className="max-w-2xl">
        <h1 className="text-[clamp(1.75rem,3vw,2.35rem)] font-semibold tracking-[-0.025em] text-[#d5d6db]">
          projects
        </h1>
        <p className="mt-3 text-[15px] leading-[1.7] text-[#8c8b94]">
          Public repositories from{' '}
          <a
            href="https://github.com/Kamil-Suhak"
            target="_blank"
            rel="noreferrer noopener"
            className="quiet-link text-[#d5d6db]"
          >
            github.com/kamil-suhak
          </a>
          —spanning systems utilities, local-first apps, production web software, and ML research.
        </p>
      </header>

      {/* Functional category filter tabs + reversible featured/flat layout toggle */}
      <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#464349]/50 pb-4">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#222128] text-[#d5d6db] border border-[#707587]/70'
                    : 'text-[#8c8b94] border border-transparent hover:text-[#d5d6db] hover:bg-[#1b1a20]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Projects layout mode"
          className="inline-flex items-center gap-1 self-start sm:self-auto bg-[#1b1a20] border border-[#464349]/55 rounded-md p-0.5"
        >
          <button
            type="button"
            onClick={() => setUseFeaturedLayout(true)}
            aria-pressed={useFeaturedLayout}
            className={`px-2.5 py-1 text-xs rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              useFeaturedLayout
                ? 'bg-[#282730] text-[#d5d6db] font-medium'
                : 'text-[#8c8b94] hover:text-[#d5d6db]'
            }`}
          >
            featured + list
          </button>
          <button
            type="button"
            onClick={() => setUseFeaturedLayout(false)}
            aria-pressed={!useFeaturedLayout}
            className={`px-2.5 py-1 text-xs rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              !useFeaturedLayout
                ? 'bg-[#282730] text-[#d5d6db] font-medium'
                : 'text-[#8c8b94] hover:text-[#d5d6db]'
            }`}
          >
            all grid
          </button>
        </div>
      </div>

      {/* Project Content */}
      {filteredProjects.length === 0 ? (
        <div className="py-20 text-center border-b border-[#464349]/45">
          <p className="text-sm text-[#8c8b94]">No projects in this category yet.</p>
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className="mt-4 px-4 py-2 text-xs font-medium text-[#d5d6db] bg-[#1b1a20] border border-[#464349] rounded-md hover:border-[#707587] transition-colors cursor-pointer"
          >
            Show all projects
          </button>
        </div>
      ) : showSplitView ? (
        <div className="mt-10 space-y-16">
          {/* Curated Featured Grid */}
          <section aria-labelledby="featured-projects-heading">
            <h2
              id="featured-projects-heading"
              className="text-xs font-medium text-[#707587] mb-5"
            >
              selected builds
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} onNavigate={onNavigate} />
              ))}
            </div>
          </section>

          {/* Compact Archive List */}
          <section aria-labelledby="more-projects-heading">
            <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#464349]/50">
              <h2 id="more-projects-heading" className="text-xs font-medium text-[#707587]">
                more repositories
              </h2>
              <span className="font-mono text-xs tabular-nums text-[#5a5c6b]">
                {archiveProjects.length} items
              </span>
            </div>

            <div className="divide-y divide-[#464349]/40">
              {archiveProjects.map((project) => (
                <a
                  key={project.slug}
                  href={routeToPath({view: 'project-detail', slug: project.slug})}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({view: 'project-detail', slug: project.slug});
                  }}
                  className="group py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 hover:bg-[#1b1a20]/50 -mx-3 px-3 rounded-md transition-colors duration-150"
                >
                  <div className="min-w-0 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                    <span className="font-display text-[15px] font-medium text-[#d5d6db] group-hover:text-white whitespace-nowrap shrink-0">
                      {project.name}
                    </span>
                    <span className="text-sm text-[#8c8b94] truncate">{project.tagline}</span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-[#707587] shrink-0">
                    <span className="hidden md:inline text-[#8c8b94]">
                      {project.stack.slice(0, 2).join(' · ')}
                    </span>
                    <span className="font-mono tabular-nums text-[#5a5c6b]">{project.year}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#5a5c6b] group-hover:text-[#d5d6db] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} onNavigate={onNavigate} />
          ))}
        </div>
      )}
    </main>
  );
}

interface ProjectDetailProps {
  slug: string;
  onNavigate: (route: Route) => void;
}

export function ProjectDetailView({slug, onNavigate}: ProjectDetailProps) {
  const project: ProjectEntry | undefined = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="view-enter mx-auto max-w-3xl px-6 sm:px-10 py-24">
        <p className="text-sm text-[#8c8b94]">Project not found.</p>
        <button
          type="button"
          onClick={() => onNavigate({view: 'projects'})}
          className="mt-6 inline-flex items-center gap-2 text-sm text-[#d5d6db] hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#707587]" aria-hidden="true" />
          <span>back to projects</span>
        </button>
      </main>
    );
  }

  return (
    <main className="view-enter mx-auto max-w-3xl px-6 sm:px-10 py-14 sm:py-20">
      <div className="flex items-center justify-between gap-4 mb-10">
        <button
          type="button"
          onClick={() => onNavigate({view: 'projects'})}
          className="inline-flex items-center gap-2 text-sm text-[#8c8b94] hover:text-[#d5d6db] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>back to projects</span>
        </button>
        <span className="hidden sm:inline font-mono text-xs text-[#5a5c6b]">
          Esc to return
        </span>
      </div>

      <header>
        <p className="text-xs text-[#8c8b94] tabular-nums">
          <span className="font-mono">{project.year}</span>
          <span className="mx-2 text-[#5a5c6b]" aria-hidden="true">
            ·
          </span>
          <span>{project.category}</span>
          <span className="mx-2 text-[#5a5c6b]" aria-hidden="true">
            ·
          </span>
          <span>{project.status}</span>
        </p>

        <h1 className="mt-3 text-[clamp(1.9rem,3.4vw,2.6rem)] font-semibold tracking-[-0.025em] text-[#d5d6db]">
          {project.name}
        </h1>
        <p className="mt-3 text-base leading-[1.7] text-[#8c8b94]">{project.tagline}</p>

        <div className="mt-6 flex flex-wrap items-center gap-5 text-sm">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="quiet-link inline-flex items-center gap-1.5 text-[#d5d6db]"
          >
            <span>Source on GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#707587]" aria-hidden="true" />
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="quiet-link inline-flex items-center gap-1.5 text-[#8c8b94] hover:text-[#d5d6db]"
            >
              <span>Live site</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#5a5c6b]" aria-hidden="true" />
            </a>
          )}
        </div>
      </header>

      <div className="mt-10 aspect-[21/10] w-full rounded-lg border border-[#464349]/55 overflow-hidden bg-[#18171c]">
        <ProjectDiagram kind={project.diagram} />
      </div>

      <div className="mt-12 space-y-10 text-[15.5px] leading-[1.78] text-[#d5d6db]/90">
        <section>
          <h2 className="text-base font-semibold text-[#d5d6db] mb-3">Why it exists</h2>
          <p className="text-[#8c8b94]">{project.problem}</p>
        </section>

        <section className="pt-8 border-t border-[#464349]/45">
          <h2 className="text-base font-semibold text-[#d5d6db] mb-3">Architecture</h2>
          <p className="text-[#8c8b94]">{project.architecture}</p>
        </section>

        <section className="pt-8 border-t border-[#464349]/45">
          <h2 className="text-base font-semibold text-[#d5d6db] mb-4">Key highlights</h2>
          <ul className="space-y-3 text-[#8c8b94]">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-2.5 w-1.5 h-px bg-[#707587] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-8 border-t border-[#464349]/45">
          <h2 className="text-base font-semibold text-[#d5d6db] mb-2">Built with</h2>
          <p className="text-sm text-[#707587]">{project.stack.join(' · ')}</p>
        </section>
      </div>
    </main>
  );
}
