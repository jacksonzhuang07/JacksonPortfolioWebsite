import { Github, Linkedin, Mail, MessageSquare } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" className="py-16 px-6 border-t border-border">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
          Get in Touch
        </h2>
        <p className="mt-4 text-muted-foreground max-w-md mx-auto">
          I&apos;m always open to new opportunities and interesting projects. 
          Have a tech problem? Let me help.
        </p>
        
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:jacksonzhuang3@cmail.carleton.ca"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-medium hover:bg-foreground/90 transition-colors"
          >
            <Mail className="w-4 h-4" />
            Say Hello
          </a>
          <a
            href="https://tally.so/r/Me5VMA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-foreground text-foreground font-medium hover:bg-foreground hover:text-background transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            Submit a Request
          </a>
        </div>
        
        <div className="mt-12 flex items-center justify-center gap-6">
          <a
            href="https://github.com/jacksonzhuang07"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/jacksonzhuang07/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
        
        <p className="mt-12 text-sm text-muted-foreground">
          {new Date().getFullYear()} Jackson Zhuang. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
