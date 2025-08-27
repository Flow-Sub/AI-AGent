"use client"

import Link from "next/link"
import {
  ArrowRight,
  Bot,
  Brain,
  MessageSquare,
  Cog,
  BarChart3,
  CheckCircle,
  Star,
  Users,
  Shield,
  Sparkles,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { GradientBackground } from "@/components/ui/gradient-background"
import { GlassCard } from "@/components/ui/glass-card"

export default function AIAgents() {
  return (
    <div className="flex min-h-screen flex-col">
      <GradientBackground />

      <style jsx>{`
        .agent-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .agent-card:hover {
          transform: translateY(-12px) scale(1.03);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
        }
        
        .agent-avatar {
          transition: all 0.3s ease;
        }
        
        .agent-card:hover .agent-avatar {
          transform: scale(1.1) rotate(5deg);
        }
        
        .pulse-animation {
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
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
              <Link
                href="/solutions"
                className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Solutions
              </Link>
              <Link href="/ai-agents" className="flex items-center text-sm font-medium text-primary">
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
              AI Agent Gallery
            </div>
            <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl gradient-text">
              Meet Our AI Agent Collection
            </h1>
            <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8 glass-effect p-4 rounded-lg">
              Explore our comprehensive library of pre-built AI agents, each designed with unique personalities and
              specialized capabilities to transform your business operations.
            </p>
          </div>
        </section>

        <section className="container space-y-12 py-8 md:py-12 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center mb-12">
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-5xl gradient-text">
              Meet Your AI Team
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Each agent is carefully crafted with unique personalities, specialized skills, and proven track records.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <GlassCard className="p-8 relative agent-card group" highlight>
              <div className="absolute -top-4 left-0 right-0 mx-auto w-fit rounded-full bg-primary/80 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-primary-foreground">
                Most Popular
              </div>
              <div className="w-full h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-blue-500/30 rounded-lg flex items-center justify-center mb-6 agent-avatar">
                <MessageSquare className="h-12 w-12 text-blue-400" />
                <div className="absolute top-2 right-2 w-3 h-3 bg-green-400 rounded-full pulse-animation"></div>
              </div>
              <h3 className="text-2xl font-bold mb-2">Sophia - Customer Support Specialist</h3>
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="text-sm text-muted-foreground ml-2">(4.9/5 • 2,847 reviews)</span>
              </div>

              <div className="bg-blue-500/10 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-sm mb-2 text-blue-400">Personality Traits</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-blue-500/20 rounded-full text-xs">Empathetic</span>
                  <span className="px-2 py-1 bg-blue-500/20 rounded-full text-xs">Patient</span>
                  <span className="px-2 py-1 bg-blue-500/20 rounded-full text-xs">Solution-focused</span>
                </div>
              </div>

              <p className="text-muted-foreground mb-6">
                Sophia combines emotional intelligence with deep product knowledge. Trained on 50,000+ customer
                interactions, she handles complex queries with warmth and provides personalized solutions that increase
                satisfaction by 40%.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">2.3s</div>
                  <div className="text-xs text-muted-foreground">Avg Response</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">94%</div>
                  <div className="text-xs text-muted-foreground">Resolution Rate</div>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  24/7 multilingual support (12 languages)
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Advanced emotion detection & empathy
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Smart escalation to human agents
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  CRM & ticketing system integration
                </li>
              </ul>
              <Button className="w-full bg-primary/90 backdrop-blur-sm group-hover:bg-primary transition-colors">
                Deploy Sophia <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </GlassCard>

            <GlassCard className="p-8 agent-card group">
              <div className="w-full h-32 bg-gradient-to-br from-green-500/20 to-teal-500/20 backdrop-blur-sm border border-green-500/30 rounded-lg flex items-center justify-center mb-6 agent-avatar">
                <Cog className="h-12 w-12 text-green-400" />
                <div className="absolute top-2 right-2 w-3 h-3 bg-green-400 rounded-full pulse-animation"></div>
              </div>
              <h3 className="text-2xl font-bold mb-2">Marcus - Workflow Automation Expert</h3>
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="text-sm text-muted-foreground ml-2">(4.8/5 • 1,923 reviews)</span>
              </div>

              <div className="bg-green-500/10 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-sm mb-2 text-green-400">Specializations</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-green-500/20 rounded-full text-xs">Process Mining</span>
                  <span className="px-2 py-1 bg-green-500/20 rounded-full text-xs">API Integration</span>
                  <span className="px-2 py-1 bg-green-500/20 rounded-full text-xs">Data Flow</span>
                </div>
              </div>

              <p className="text-muted-foreground mb-6">
                Marcus excels at identifying bottlenecks and automating repetitive tasks. With expertise in 200+
                business tools, he creates seamless workflows that save companies an average of 35 hours per week.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">200+</div>
                  <div className="text-xs text-muted-foreground">Tool Integrations</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">85%</div>
                  <div className="text-xs text-muted-foreground">Time Reduction</div>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Advanced process automation & optimization
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Real-time API integrations & webhooks
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Custom workflow builder interface
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Performance analytics & reporting
                </li>
              </ul>
              <Button className="w-full bg-primary/90 backdrop-blur-sm group-hover:bg-primary transition-colors">
                Deploy Marcus <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </GlassCard>

            <GlassCard className="p-8 agent-card group">
              <div className="w-full h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-500/30 rounded-lg flex items-center justify-center mb-6 agent-avatar">
                <BarChart3 className="h-12 w-12 text-purple-400" />
                <div className="absolute top-2 right-2 w-3 h-3 bg-green-400 rounded-full pulse-animation"></div>
              </div>
              <h3 className="text-2xl font-bold mb-2">Elena - Data Analytics Specialist</h3>
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="text-sm text-muted-foreground ml-2">(4.7/5 • 1,456 reviews)</span>
              </div>

              <div className="bg-purple-500/10 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-sm mb-2 text-purple-400">Analytics Expertise</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-purple-500/20 rounded-full text-xs">Predictive ML</span>
                  <span className="px-2 py-1 bg-purple-500/20 rounded-full text-xs">Real-time BI</span>
                  <span className="px-2 py-1 bg-purple-500/20 rounded-full text-xs">Data Mining</span>
                </div>
              </div>

              <p className="text-muted-foreground mb-6">
                Elena transforms raw data into strategic insights using advanced machine learning. She processes
                millions of data points daily and delivers actionable recommendations that improve business outcomes by
                28%.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">10TB</div>
                  <div className="text-xs text-muted-foreground">Daily Processing</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">92%</div>
                  <div className="text-xs text-muted-foreground">Prediction Accuracy</div>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Real-time analytics & live dashboards
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Advanced predictive modeling & forecasting
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Interactive data visualization tools
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Automated insight generation & alerts
                </li>
              </ul>
              <Button className="w-full bg-primary/90 backdrop-blur-sm group-hover:bg-primary transition-colors">
                Deploy Elena <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </GlassCard>

            <GlassCard className="p-8 agent-card group">
              <div className="w-full h-32 bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-500/30 rounded-lg flex items-center justify-center mb-6 agent-avatar">
                <Brain className="h-12 w-12 text-orange-400" />
                <div className="absolute top-2 right-2 w-3 h-3 bg-green-400 rounded-full pulse-animation"></div>
              </div>
              <h3 className="text-2xl font-bold mb-2">Alex - Sales Conversion Expert</h3>
              <div className="flex items-center gap-1 mb-4">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
                <Star className="h-4 w-4 text-gray-300" />
                <span className="text-sm text-muted-foreground ml-2">(4.6/5 • 2,134 reviews)</span>
              </div>

              <div className="bg-orange-500/10 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-sm mb-2 text-orange-400">Sales Methodology</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-orange-500/20 rounded-full text-xs">SPIN Selling</span>
                  <span className="px-2 py-1 bg-orange-500/20 rounded-full text-xs">Consultative</span>
                  <span className="px-2 py-1 bg-orange-500/20 rounded-full text-xs">Value-based</span>
                </div>
              </div>

              <p className="text-muted-foreground mb-6">
                Alex combines psychological insights with sales expertise to guide prospects through personalized buying
                journeys. Trained on 100,000+ successful sales conversations with a 67% conversion rate improvement.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-400">67%</div>
                  <div className="text-xs text-muted-foreground">Conversion Boost</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-400">3.2x</div>
                  <div className="text-xs text-muted-foreground">Revenue Increase</div>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Advanced lead qualification & scoring
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Personalized objection handling strategies
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  CRM integration & pipeline management
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  A/B testing & conversion optimization
                </li>
              </ul>
              <Button className="w-full bg-primary/90 backdrop-blur-sm group-hover:bg-primary transition-colors">
                Deploy Alex <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </GlassCard>

            <GlassCard className="p-8 agent-card group">
              <div className="w-full h-32 bg-gradient-to-br from-teal-500/20 to-blue-500/20 backdrop-blur-sm border border-teal-500/30 rounded-lg flex items-center justify-center mb-6 agent-avatar">
                <Users className="h-12 w-12 text-teal-400" />
                <div className="absolute top-2 right-2 w-3 h-3 bg-green-400 rounded-full pulse-animation"></div>
              </div>
              <h3 className="text-2xl font-bold mb-2">Maya - HR & People Operations</h3>
              <div className="flex items-center gap-1 mb-4">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
                <Star className="h-4 w-4 text-gray-300" />
                <span className="text-sm text-muted-foreground ml-2">(4.5/5 • 987 reviews)</span>
              </div>

              <div className="bg-teal-500/10 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-sm mb-2 text-teal-400">HR Certifications</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-teal-500/20 rounded-full text-xs">SHRM-CP</span>
                  <span className="px-2 py-1 bg-teal-500/20 rounded-full text-xs">PHR</span>
                  <span className="px-2 py-1 bg-teal-500/20 rounded-full text-xs">GDPR Expert</span>
                </div>
              </div>

              <p className="text-muted-foreground mb-6">
                Maya streamlines HR processes with empathy and compliance expertise. She handles sensitive employee
                matters with discretion and reduces HR workload by 55% while improving employee satisfaction.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-400">55%</div>
                  <div className="text-xs text-muted-foreground">Workload Reduction</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-400">4.8/5</div>
                  <div className="text-xs text-muted-foreground">Employee Rating</div>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Automated employee onboarding workflows
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Policy guidance & compliance monitoring
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Benefits administration & enrollment
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Performance review automation
                </li>
              </ul>
              <Button className="w-full bg-primary/90 backdrop-blur-sm group-hover:bg-primary transition-colors">
                Deploy Maya <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </GlassCard>

            <GlassCard className="p-8 agent-card group">
              <div className="w-full h-32 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 backdrop-blur-sm border border-indigo-500/30 rounded-lg flex items-center justify-center mb-6 agent-avatar">
                <Sparkles className="h-12 w-12 text-indigo-400" />
                <div className="absolute top-2 right-2 w-3 h-3 bg-yellow-400 rounded-full pulse-animation"></div>
              </div>
              <h3 className="text-2xl font-bold mb-2">Custom Agent Builder</h3>
              <div className="flex items-center gap-1 mb-4">
                <span className="text-sm font-medium text-primary">Build Your Perfect Agent</span>
                <Shield className="h-4 w-4 text-green-400 ml-2" />
              </div>

              <div className="bg-indigo-500/10 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-sm mb-2 text-indigo-400">Customization Options</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-indigo-500/20 rounded-full text-xs">Personality</span>
                  <span className="px-2 py-1 bg-indigo-500/20 rounded-full text-xs">Knowledge Base</span>
                  <span className="px-2 py-1 bg-indigo-500/20 rounded-full text-xs">Integrations</span>
                </div>
              </div>

              <p className="text-muted-foreground mb-6">
                Design an AI agent perfectly tailored to your business needs. Choose personality traits, specialized
                knowledge, custom training data, and specific integrations. Average development time: 2-3 weeks.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-indigo-400">500+</div>
                  <div className="text-xs text-muted-foreground">Custom Agents Built</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-indigo-400">14 days</div>
                  <div className="text-xs text-muted-foreground">Avg. Delivery</div>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Custom personality & communication style
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Industry-specific knowledge training
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Bespoke API integrations & workflows
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                  Ongoing optimization & fine-tuning
                </li>
              </ul>
              <Button className="w-full bg-primary/90 backdrop-blur-sm group-hover:bg-primary transition-colors">
                Start Building <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </GlassCard>
          </div>
        </section>

        <section className="container py-8 md:py-12 lg:py-24">
          <GlassCard className="mx-auto max-w-[58rem] p-8" highlight>
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div className="max-w-[32rem] space-y-2">
                <h2 className="text-3xl font-bold tracking-tight gradient-text">Ready to deploy your AI agent?</h2>
                <p className="text-muted-foreground">
                  Choose from our pre-built agents or create a custom solution. Get started in minutes with our
                  intuitive deployment platform.
                </p>
              </div>
              <Button size="lg" className="shrink-0 bg-primary/90 backdrop-blur-sm">
                Get Started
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
