"use client"

import { Github, ExternalLink, Star, GitFork } from "lucide-react"
import useSWR from "swr"

interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  stargazers_count: number
  forks_count: number
  language: string | null
  topics: string[]
  fork: boolean
}

const GITHUB_USERNAME = "jacksonzhuang07"

// ============================================================
// CURATED PROJECTS LIST
// Add or remove repository names to control which projects appear.
// Leave empty [] to show all non-forked repos sorted by stars.
// ============================================================
const CURATED_REPOS: string[] = [
  "EpictetusAIAgent",
  "QuotationGeneratorUPS",
  "Amilia-Transactional-Data-Project",
  "SanFranciscoParksDataAnalysis",
  "ColorFreeAntigravity",
  "AndroidAppColorFree",
]

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function Projects() {
  const { data: repos, error, isLoading } = useSWR<GitHubRepo[]>(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`,
    fetcher
  )

  // Filter to curated repos if list is provided, otherwise show top 6 by stars
  const projects = repos
    ?.filter((repo) => !repo.fork)
    .filter((repo) => 
      CURATED_REPOS.length === 0 || CURATED_REPOS.includes(repo.name)
    )
    .sort((a, b) => {
      // If curated, maintain the order from CURATED_REPOS
      if (CURATED_REPOS.length > 0) {
        return CURATED_REPOS.indexOf(a.name) - CURATED_REPOS.indexOf(b.name)
      }
      return b.stargazers_count - a.stargazers_count
    })
    .slice(0, CURATED_REPOS.length > 0 ? CURATED_REPOS.length : 6)

  return (
    <section id="projects" className="py-24 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Projects
        </h2>
        <p className="mt-4 text-muted-foreground text-lg max-w-2xl">
          A selection of open source projects I&apos;ve built and maintain.
        </p>

        {isLoading && (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="p-6 rounded-lg border border-border bg-background animate-pulse"
              >
                <div className="h-6 bg-secondary rounded w-1/3" />
                <div className="mt-3 h-4 bg-secondary rounded w-full" />
                <div className="mt-2 h-4 bg-secondary rounded w-2/3" />
                <div className="mt-4 flex gap-4">
                  <div className="h-4 bg-secondary rounded w-12" />
                  <div className="h-4 bg-secondary rounded w-12" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <p className="mt-12 text-muted-foreground">
            Unable to load projects. Please check back later.
          </p>
        )}

        {projects && projects.length > 0 && (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.id}
                className="group p-6 rounded-lg border border-border bg-background hover:border-muted-foreground/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-foreground/80 transition-colors">
                    {project.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-md hover:bg-secondary transition-colors"
                      aria-label={`View ${project.name} on GitHub`}
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    {project.homepage && (
                      <a
                        href={project.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-md hover:bg-secondary transition-colors"
                        aria-label={`View ${project.name} demo`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="mt-3 text-muted-foreground leading-relaxed line-clamp-2">
                  {project.description || "No description provided."}
                </p>

                <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    {project.stargazers_count.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-4 h-4" />
                    {project.forks_count}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.language && (
                    <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-secondary text-muted-foreground">
                      {project.language}
                    </span>
                  )}
                  {project.topics.slice(0, 3).map((topic) => (
                    <span
                      key={topic}
                      className="px-2.5 py-1 text-xs font-medium rounded-full bg-secondary text-muted-foreground"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}

        {projects && projects.length === 0 && (
          <p className="mt-12 text-muted-foreground">
            No public repositories found.
          </p>
        )}

        <div className="mt-12 text-center">
          <a
            href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground hover:bg-secondary transition-colors"
          >
            <Github className="w-4 h-4" />
            View all repositories
          </a>
        </div>
      </div>
    </section>
  )
}
