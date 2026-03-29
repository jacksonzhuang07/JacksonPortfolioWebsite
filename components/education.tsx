import { GraduationCap, Award, Music, Film } from "lucide-react"

const education = {
  degree: "BSc in Computer Science (Honours)",
  school: "Carleton University",
  location: "Ottawa, ON",
  coursework: [
    "Advanced SQL for Data Warehousing",
    "Business Intelligence and Data Visualization (Power BI)",
    "Financial Modelling and Quantitative Analysis",
  ],
  certifications: [
    "ITIL Foundation Certification (in progress)",
    "Pendo Project Manager Certificate",
  ],
}

const achievements = [
  {
    title: "Canadian Mathematica Contest National Champion",
    period: "2008 - 2011",
    icon: Award,
  },
  {
    title: "Dean's List Recognition",
    period: "Carleton University",
    icon: GraduationCap,
  },
  {
    title: "Digi60 Spirit of Festival Award",
    period: "2022",
    icon: Film,
  },
  {
    title: "Kiwanis Music Festival Award",
    period: "2012",
    icon: Music,
  },
]

export function Education() {
  return (
    <section id="education" className="py-20 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-12">
          Education & Achievements
        </h2>

        {/* Education */}
        <div className="mb-16">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-secondary">
              <GraduationCap className="w-6 h-6 text-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-foreground">
                {education.degree}
              </h3>
              <p className="text-muted-foreground mt-1">
                {education.school} | {education.location}
              </p>

              <div className="mt-6">
                <h4 className="text-sm font-medium text-foreground mb-3">
                  Relevant Coursework
                </h4>
                <div className="flex flex-wrap gap-2">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1 text-sm bg-secondary text-muted-foreground rounded-full"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-medium text-foreground mb-3">
                  Certifications
                </h4>
                <div className="flex flex-wrap gap-2">
                  {education.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="px-3 py-1 text-sm bg-secondary text-muted-foreground rounded-full"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-6">
            Awards & Recognition
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {achievements.map((achievement) => (
              <div
                key={achievement.title}
                className="flex items-center gap-4 p-4 rounded-lg bg-card border border-border hover:border-muted-foreground/30 transition-colors"
              >
                <div className="p-2 rounded-lg bg-secondary">
                  <achievement.icon className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    {achievement.title}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {achievement.period}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
