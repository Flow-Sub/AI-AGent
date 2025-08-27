import Link from "next/link"
import { Bot, Mail, Phone, MapPin, Send, Clock, Users, Award } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { GradientBackground } from "@/components/ui/gradient-background"
import { GlassCard } from "@/components/ui/glass-card"

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <GradientBackground />
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/5 border-b border-white/10">
        <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
          <div className="flex gap-6 md:gap-10">
            <Link href="/" className="flex items-center space-x-2">
              <Bot className="h-6 w-6 text-primary" />
              <span className="inline-block font-bold">AgentForge</span>
            </Link>
            <nav className="hidden gap-6 md:flex">
              <Link
                href="/#features"
                className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Features
              </Link>
              <Link
                href="/#demo"
                className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Demo
              </Link>
              <Link
                href="/#pricing"
                className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Pricing
              </Link>
              <Link
                href="/solutions"
                className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Solutions
              </Link>
              <Link
                href="/ai-agents"
                className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                AI Agents
              </Link>
              <Link
                href="/about"
                className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                About
              </Link>
            </nav>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-4">
            <Button className="bg-primary/90 backdrop-blur-sm" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32 overflow-hidden">
          <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center relative z-10">
            <div className="rounded-full bg-primary/10 backdrop-blur-sm px-4 py-1.5 text-sm font-medium text-primary border border-primary/20">
              Get in Touch
            </div>
            <div className="hero-glow">
              <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl gradient-text">
                Let's Build Your AI Agent Together
              </h1>
            </div>
            <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8 glass-effect p-4 rounded-lg">
              Ready to transform your business with custom AI agents? Our team of experts is here to help you design,
              build, and deploy intelligent solutions tailored to your specific needs.
            </p>
          </div>
        </section>

        {/* Contact Form & Info Section */}
        <section className="container space-y-8 py-12 md:py-16 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Contact Form */}
            <GlassCard className="p-8" highlight>
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold gradient-text">Send us a Message</h2>
                  <p className="text-muted-foreground">
                    Tell us about your project and we'll get back to you within 24 hours.
                  </p>
                </div>

                <form className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="firstName" className="text-sm font-medium">
                        First Name
                      </label>
                      <Input id="firstName" placeholder="John" className="glass-input bg-white/5 border-white/20" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="lastName" className="text-sm font-medium">
                        Last Name
                      </label>
                      <Input id="lastName" placeholder="Doe" className="glass-input bg-white/5 border-white/20" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@company.com"
                      className="glass-input bg-white/5 border-white/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="company" className="text-sm font-medium">
                      Company
                    </label>
                    <Input id="company" placeholder="Your Company" className="glass-input bg-white/5 border-white/20" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="projectType" className="text-sm font-medium">
                      Project Type
                    </label>
                    <select className="w-full px-3 py-2 glass-input bg-white/5 border-white/20 rounded-md text-sm">
                      <option value="">Select a project type</option>
                      <option value="customer-service">Customer Service Agent</option>
                      <option value="sales-automation">Sales Automation</option>
                      <option value="data-analysis">Data Analysis Agent</option>
                      <option value="workflow-automation">Workflow Automation</option>
                      <option value="custom-solution">Custom Solution</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      Project Details
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your project requirements, goals, and any specific features you need..."
                      className="glass-input bg-white/5 border-white/20 min-h-[120px]"
                    />
                  </div>

                  <Button className="w-full bg-primary/90 backdrop-blur-sm hover:bg-primary/80 transition-all duration-300">
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </div>
            </GlassCard>

            {/* Contact Information */}
            <div className="space-y-6">
              <GlassCard className="p-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold gradient-text">Contact Information</h3>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 backdrop-blur-sm">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-sm text-muted-foreground">hello@agentforge.ai</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 backdrop-blur-sm">
                        <Phone className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Phone</p>
                        <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 backdrop-blur-sm">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Office</p>
                        <p className="text-sm text-muted-foreground">
                          123 AI Street, Tech Valley
                          <br />
                          San Francisco, CA 94105
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 backdrop-blur-sm">
                        <Clock className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Business Hours</p>
                        <p className="text-sm text-muted-foreground">
                          Mon - Fri: 9:00 AM - 6:00 PM PST
                          <br />
                          Sat - Sun: Emergency support only
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold gradient-text">Why Choose AgentForge?</h3>

                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Users className="h-5 w-5 text-primary" />
                      <span className="text-sm">Expert team with 50+ AI projects delivered</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-primary" />
                      <span className="text-sm">24-hour response time guarantee</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Award className="h-5 w-5 text-primary" />
                      <span className="text-sm">98% client satisfaction rate</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Bot className="h-5 w-5 text-primary" />
                      <span className="text-sm">Custom AI solutions for every industry</span>
                    </div>
                  </div>
                </div>
              </GlassCard>

              {/* 3D Model Placeholder */}
              <div className="w-full h-64 bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur-sm border border-primary/20 rounded-xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
                <div className="text-center space-y-3 relative z-10">
                  <div className="relative">
                    <Bot className="h-16 w-16 text-primary mx-auto animate-pulse" />
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full animate-ping opacity-75" />
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full" />
                  </div>
                  <p className="text-sm font-medium text-foreground">AI Assistant Ready</p>
                  <p className="text-xs text-muted-foreground max-w-xs">
                    [3D Spline Contact Agent Model - Add your interactive assistant here]
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="container space-y-8 py-12 md:py-16 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-5xl gradient-text">
              Frequently Asked Questions
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Get answers to common questions about our AI agent development process.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <GlassCard className="p-6">
              <h3 className="font-bold mb-2">How long does it take to build a custom AI agent?</h3>
              <p className="text-sm text-muted-foreground">
                Typically 2-6 weeks depending on complexity. Simple conversational agents can be ready in 2 weeks, while
                complex automation systems may take 4-6 weeks.
              </p>
            </GlassCard>

            <GlassCard className="p-6">
              <h3 className="font-bold mb-2">Do you provide ongoing support and maintenance?</h3>
              <p className="text-sm text-muted-foreground">
                Yes! All plans include ongoing support, updates, and performance monitoring to ensure your AI agents
                continue to perform optimally.
              </p>
            </GlassCard>

            <GlassCard className="p-6">
              <h3 className="font-bold mb-2">Can you integrate with our existing systems?</h3>
              <p className="text-sm text-muted-foreground">
                Absolutely. We specialize in seamless integrations with CRMs, databases, APIs, and popular business
                tools like Salesforce, HubSpot, and Slack.
              </p>
            </GlassCard>

            <GlassCard className="p-6">
              <h3 className="font-bold mb-2">What industries do you serve?</h3>
              <p className="text-sm text-muted-foreground">
                We work across all industries including healthcare, finance, e-commerce, manufacturing, and professional
                services. Each solution is tailored to industry-specific needs.
              </p>
            </GlassCard>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-6 md:py-0 backdrop-blur-md bg-white/5">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
            <Bot className="h-6 w-6 text-primary" />
            <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
              &copy; {new Date().getFullYear()} AgentForge. All rights reserved.
            </p>
          </div>
          <div className="flex gap-4">
            <Link href="#" className="text-sm text-muted-foreground underline underline-offset-4">
              Terms
            </Link>
            <Link href="#" className="text-sm text-muted-foreground underline underline-offset-4">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
