"use client"

import Link from "next/link"
import {
  ArrowRight,
  Bot,
  Building2,
  ShoppingCart,
  Headphones,
  FileText,
  BarChart3,
  Zap,
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { GradientBackground } from "@/components/ui/gradient-background"
import { GlassCard } from "@/components/ui/glass-card"

export default function Solutions() {
  return (
    <div className="flex min-h-screen flex-col">
      <GradientBackground />

      <style jsx>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        
        .slide-animation {
          animation: slideIn 0.8s ease-out forwards;
        }
        
        .hover-lift {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .hover-lift:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }
        
        .testimonial-slide {
          min-width: 100%;
          transition: transform 0.5s ease-in-out;
        }
      `}</style>

      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/5 border-b border-white/10">
        <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
          <div className="flex gap-6 md:gap-10">
            <Link href="/" className="flex items-center space-x-2">
              <Bot className="h-6 w-6 text-primary" />
              <span className="inline-block font-bold">AgentForge</span>
            </Link>
            <nav className="hidden gap-6 md:flex">
              <Link
                href="/"
                className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Home
              </Link>
              <Link href="/solutions" className="flex items-center text-sm font-medium text-primary">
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
            <Button variant="outline" className="hidden sm:flex glass-button bg-transparent">
              Sign In
            </Button>
            <Button className="bg-primary/90 backdrop-blur-sm">Get Started</Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32">
          <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center relative z-10">
            <div className="rounded-full bg-primary/10 backdrop-blur-sm px-4 py-1.5 text-sm font-medium text-primary border border-primary/20">
              Industry Solutions
            </div>
            <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl gradient-text">
              AI Agents for Every Industry
            </h1>
            <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8 glass-effect p-4 rounded-lg">
              Discover how our custom AI agents transform businesses across different industries with tailored solutions
              that understand your unique challenges and requirements.
            </p>
          </div>
        </section>

        <section className="container space-y-12 py-8 md:py-12 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center mb-12">
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-5xl gradient-text">
              Industry-Specific Solutions
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Discover how our AI agents are transforming businesses across different industries with measurable
              results.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <GlassCard className="p-8 hover-lift group" highlight>
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/20 backdrop-blur-sm mb-6 group-hover:bg-blue-500/30 transition-colors">
                <Building2 className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Enterprise & Corporate</h3>
              <p className="text-muted-foreground mb-6">
                Streamline operations with AI agents that handle HR inquiries, automate workflows, and provide
                intelligent document processing for large organizations.
              </p>

              <div className="bg-blue-500/10 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Avg. Time Saved</span>
                  <span className="font-semibold text-blue-400">40+ hours/week</span>
                </div>
                <div className="flex items-center justify-between text-sm mt-2">
                  <span className="text-muted-foreground">Cost Reduction</span>
                  <span className="font-semibold text-blue-400">65%</span>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Employee onboarding automation
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Document processing & analysis
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Internal helpdesk support
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Compliance monitoring
                </li>
              </ul>
              <Button className="w-full bg-primary/90 backdrop-blur-sm group-hover:bg-primary transition-colors">
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </GlassCard>

            <GlassCard className="p-8 hover-lift group">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20 backdrop-blur-sm mb-6 group-hover:bg-green-500/30 transition-colors">
                <ShoppingCart className="h-8 w-8 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">E-commerce & Retail</h3>
              <p className="text-muted-foreground mb-6">
                Boost sales and customer satisfaction with AI agents that provide personalized shopping experiences,
                handle returns, and manage inventory intelligently.
              </p>

              <div className="bg-green-500/10 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Sales Increase</span>
                  <span className="font-semibold text-green-400">+35%</span>
                </div>
                <div className="flex items-center justify-between text-sm mt-2">
                  <span className="text-muted-foreground">Customer Satisfaction</span>
                  <span className="font-semibold text-green-400">4.8/5</span>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Personal shopping assistant
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Order tracking & support
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Inventory management
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Abandoned cart recovery
                </li>
              </ul>
              <Button className="w-full bg-primary/90 backdrop-blur-sm group-hover:bg-primary transition-colors">
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </GlassCard>

            <GlassCard className="p-8 hover-lift group">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-500/20 backdrop-blur-sm mb-6 group-hover:bg-purple-500/30 transition-colors">
                <Headphones className="h-8 w-8 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Customer Service</h3>
              <p className="text-muted-foreground mb-6">
                Deliver exceptional 24/7 customer support with AI agents that understand context, escalate complex
                issues, and maintain conversation history seamlessly.
              </p>

              <div className="bg-purple-500/10 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Response Time</span>
                  <span className="font-semibold text-purple-400">&lt;30 seconds</span>
                </div>
                <div className="flex items-center justify-between text-sm mt-2">
                  <span className="text-muted-foreground">Resolution Rate</span>
                  <span className="font-semibold text-purple-400">92%</span>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  24/7 multilingual support
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Intelligent ticket routing
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Sentiment analysis & escalation
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Knowledge base integration
                </li>
              </ul>
              <Button className="w-full bg-primary/90 backdrop-blur-sm group-hover:bg-primary transition-colors">
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </GlassCard>

            <GlassCard className="p-8 hover-lift group">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500/20 backdrop-blur-sm mb-6 group-hover:bg-orange-500/30 transition-colors">
                <FileText className="h-8 w-8 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Legal & Compliance</h3>
              <p className="text-muted-foreground mb-6">
                Automate legal document review, compliance monitoring, and contract analysis with AI agents trained on
                legal frameworks and industry regulations.
              </p>

              <div className="bg-orange-500/10 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Document Processing</span>
                  <span className="font-semibold text-orange-400">10x faster</span>
                </div>
                <div className="flex items-center justify-between text-sm mt-2">
                  <span className="text-muted-foreground">Accuracy Rate</span>
                  <span className="font-semibold text-orange-400">99.2%</span>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Contract analysis & review
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Compliance monitoring
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Legal research assistance
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Risk assessment automation
                </li>
              </ul>
              <Button className="w-full bg-primary/90 backdrop-blur-sm group-hover:bg-primary transition-colors">
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </GlassCard>

            <GlassCard className="p-8 hover-lift group">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500/20 backdrop-blur-sm mb-6 group-hover:bg-red-500/30 transition-colors">
                <BarChart3 className="h-8 w-8 text-red-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Finance & Banking</h3>
              <p className="text-muted-foreground mb-6">
                Enhance financial services with AI agents that provide investment advice, fraud detection, and
                personalized banking experiences while maintaining top-tier security.
              </p>

              <div className="bg-red-500/10 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Fraud Detection</span>
                  <span className="font-semibold text-red-400">99.8%</span>
                </div>
                <div className="flex items-center justify-between text-sm mt-2">
                  <span className="text-muted-foreground">Processing Speed</span>
                  <span className="font-semibold text-red-400">Real-time</span>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Fraud detection & prevention
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Investment advisory
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Risk assessment automation
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Regulatory compliance
                </li>
              </ul>
              <Button className="w-full bg-primary/90 backdrop-blur-sm group-hover:bg-primary transition-colors">
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </GlassCard>

            <GlassCard className="p-8 hover-lift group">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-500/20 backdrop-blur-sm mb-6 group-hover:bg-teal-500/30 transition-colors">
                <Bot className="h-8 w-8 text-teal-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Healthcare & Medical</h3>
              <p className="text-muted-foreground mb-6">
                Improve patient care with AI agents that handle appointment scheduling, provide health information, and
                assist with medical documentation while ensuring HIPAA compliance.
              </p>

              <div className="bg-teal-500/10 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Patient Satisfaction</span>
                  <span className="font-semibold text-teal-400">4.9/5</span>
                </div>
                <div className="flex items-center justify-between text-sm mt-2">
                  <span className="text-muted-foreground">Admin Time Saved</span>
                  <span className="font-semibold text-teal-400">60%</span>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Patient scheduling & reminders
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Medical documentation
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Health information assistance
                </li>
                <li className="flex items-center text-sm">
                  <Zap className="mr-2 h-4 w-4 text-primary" />
                  Insurance verification
                </li>
              </ul>
              <Button className="w-full bg-primary/90 backdrop-blur-sm group-hover:bg-primary transition-colors">
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </GlassCard>
          </div>
        </section>

        <section className="container py-8 md:py-12 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center mb-12">
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-5xl gradient-text">
              What Our Clients Say
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Real results from real businesses using our AI agent solutions.
            </p>
          </div>

          <div className="relative overflow-hidden">
            <div className="flex transition-transform duration-500 ease-in-out" id="testimonial-slider">
              <div className="testimonial-slide">
                <GlassCard className="mx-auto max-w-4xl p-8" highlight>
                  <div className="flex flex-col items-center text-center space-y-6">
                    <Quote className="h-12 w-12 text-primary/60" />
                    <blockquote className="text-xl font-medium leading-relaxed">
                      "AgentForge's customer service AI reduced our response time by 85% and improved customer
                      satisfaction scores dramatically. The implementation was seamless and the results were immediate."
                    </blockquote>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                        <span className="text-lg font-bold">SJ</span>
                      </div>
                      <div className="text-left">
                        <div className="font-semibold">Sarah Johnson</div>
                        <div className="text-sm text-muted-foreground">CEO, TechFlow Solutions</div>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </div>

              <div className="testimonial-slide">
                <GlassCard className="mx-auto max-w-4xl p-8" highlight>
                  <div className="flex flex-col items-center text-center space-y-6">
                    <Quote className="h-12 w-12 text-primary/60" />
                    <blockquote className="text-xl font-medium leading-relaxed">
                      "The automation agent has transformed our workflow efficiency. We've saved over 40 hours per week
                      on manual tasks and our team can now focus on strategic initiatives."
                    </blockquote>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500/20 to-teal-500/20 flex items-center justify-center">
                        <span className="text-lg font-bold">MC</span>
                      </div>
                      <div className="text-left">
                        <div className="font-semibold">Michael Chen</div>
                        <div className="text-sm text-muted-foreground">Operations Director, RetailMax</div>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </div>

              <div className="testimonial-slide">
                <GlassCard className="mx-auto max-w-4xl p-8" highlight>
                  <div className="flex flex-col items-center text-center space-y-6">
                    <Quote className="h-12 w-12 text-primary/60" />
                    <blockquote className="text-xl font-medium leading-relaxed">
                      "Our sales have increased by 35% since implementing the e-commerce AI agent. The personalized
                      shopping experience has been a game-changer for customer engagement."
                    </blockquote>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                        <span className="text-lg font-bold">ER</span>
                      </div>
                      <div className="text-left">
                        <div className="font-semibold">Emily Rodriguez</div>
                        <div className="text-sm text-muted-foreground">Founder, StyleHub Boutique</div>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </div>
            </div>

            <div className="flex justify-center space-x-4 mt-8">
              <Button
                variant="outline"
                size="sm"
                className="glass-button bg-transparent"
                onClick={() => {
                  const slider = document.getElementById("testimonial-slider")
                  if (slider) {
                    const currentTransform = slider.style.transform
                    const currentX = currentTransform ? Number.parseInt(currentTransform.match(/-?\d+/)?.[0] || "0") : 0
                    const newX = Math.min(0, currentX + 100)
                    slider.style.transform = `translateX(${newX}%)`
                  }
                }}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="glass-button bg-transparent"
                onClick={() => {
                  const slider = document.getElementById("testimonial-slider")
                  if (slider) {
                    const currentTransform = slider.style.transform
                    const currentX = currentTransform ? Number.parseInt(currentTransform.match(/-?\d+/)?.[0] || "0") : 0
                    const newX = Math.max(-200, currentX - 100)
                    slider.style.transform = `translateX(${newX}%)`
                  }
                }}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>

        <section className="container py-8 md:py-12 lg:py-24">
          <GlassCard className="mx-auto max-w-[58rem] p-8" highlight>
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div className="max-w-[32rem] space-y-2">
                <h2 className="text-3xl font-bold tracking-tight gradient-text">Don't see your industry?</h2>
                <p className="text-muted-foreground">
                  We create custom AI agent solutions for any industry. Contact our team to discuss your specific
                  requirements and challenges.
                </p>
              </div>
              <Button size="lg" className="shrink-0 bg-primary/90 backdrop-blur-sm">
                Contact Sales
              </Button>
            </div>
          </GlassCard>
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
