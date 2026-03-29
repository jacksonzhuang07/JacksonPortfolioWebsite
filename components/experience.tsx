const experiences = [
  {
    role: "IT Analyst",
    company: "Customs Brokerage",
    companyUrl: "#",
    period: "2025 - Present",
    description: "Analyzing and optimizing IT systems for customs and trade compliance operations. Implementing process automation solutions and supporting data-driven decision making across the organization.",
    technologies: ["Data Analysis", "Process Automation", "SQL", "Power BI"],
  },
  {
    role: "Software Developer",
    company: "Employment and Social Development Canada",
    companyUrl: "https://www.canada.ca/en/employment-social-development.html",
    period: "2023 - 2024",
    description: "Developed monitoring scripts using Python and PowerShell to automate daily data collection workflows. Led functional validation and quality gates for application release cycles, ensuring data integrity in pre-production environments.",
    technologies: ["Python", "PowerShell", "SQL", "Data Integrity"],
  },
  {
    role: "Database Analyst",
    company: "Environment Canada",
    companyUrl: "https://www.canada.ca/en/environment-climate-change.html",
    period: "2022 - 2023",
    description: "Maintained database health across Oracle, SQL, and Postgres environments. Documented incident resolution workflows and monitored file transfer integrity for production applications.",
    technologies: ["Oracle", "PostgreSQL", "SQL", "FTP/SFTP"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Experience
        </h2>
        <p className="mt-4 text-muted-foreground text-lg">
          My professional journey in software development.
        </p>
        
        <div className="mt-12 space-y-12">
          {experiences.map((exp, index) => (
            <article key={index} className="relative pl-8 border-l border-border">
              <div className="absolute left-0 top-0 w-3 h-3 -translate-x-[7px] rounded-full bg-muted-foreground" />
              
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <h3 className="text-xl font-semibold text-foreground">
                  {exp.role}
                </h3>
                <span className="text-sm text-muted-foreground">
                  {exp.period}
                </span>
              </div>
              
              <a
                href={exp.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-muted-foreground hover:text-foreground transition-colors"
              >
                {exp.company}
              </a>
              
              <p className="mt-3 text-muted-foreground leading-relaxed">
                {exp.description}
              </p>
              
              <div className="mt-4 flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-medium rounded-full bg-secondary text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
