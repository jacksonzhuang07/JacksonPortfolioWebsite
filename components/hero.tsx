import Image from "next/image"
import { Github, Linkedin, Mail } from "lucide-react"

export function Hero() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="relative w-48 h-48 md:w-64 md:h-64 flex-shrink-0">
            <div className="absolute inset-0 rounded-full bg-muted" />
            <Image
              src="/profile.jpg"
              alt="Profile photo"
              fill
              className="rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              priority
            />
          </div>
          
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
              Jackson Zhuang
            </h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground">
              AI Solution Architect
            </p>
            <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
              Computer Science graduate from Carleton University with expertise in 
              data integrity, process automation, and advanced analytics. Trilingual 
              in English, French, and Mandarin. Passionate about building efficient 
              workflows using SQL, Python, Power BI, and modern development tools.
            </p>
            
            <div className="mt-8 flex items-center gap-4 justify-center md:justify-start">
              <a
                href="https://github.com/jacksonzhuang07"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary hover:bg-accent transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/jacksonzhuang07/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary hover:bg-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:jacksonzhuang3@cmail.carleton.ca"
                className="p-3 rounded-full bg-secondary hover:bg-accent transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
