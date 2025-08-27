import Link from "next/link"
import { Bot, Users, Target, Award, Lightbulb, Heart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { GradientBackground } from "@/components/ui/gradient-background"
import { GlassCard } from "@/components/ui/glass-card"

export default function About() {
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
              <Link
                href="/ai-agents"
                className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                AI Agents
              </Link>
              <Link href="/about" className="flex items-center text-sm font-medium text-primary">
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
              About AgentForge
            </div>
            <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl gradient-text">
              Pioneering the Future of AI Agents
            </h1>
            <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8 glass-effect p-4 rounded-lg">
              We're on a mission to democratize AI by making intelligent agents accessible to every business, regardless
              of size or technical expertise.
            </p>
          </div>
        </section>

        <section className="container space-y-12 py-8 md:py-12 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="space-y-6">
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl gradient-text">Our Story</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Founded in 2023 by a team of AI researchers and business automation experts, AgentForge was born from a
                simple observation: while AI technology was advancing rapidly, most businesses couldn't access or
                implement it effectively.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We set out to bridge this gap by creating a platform that makes AI agent deployment as simple as setting
                up a website. Today, we're proud to serve thousands of businesses worldwide, from startups to Fortune
                500 companies.
              </p>
            </div>
            <div className="w-full h-80 bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur-sm border border-primary/20 rounded-xl flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
              <div className="text-center space-y-3 relative z-10">
                <Bot className="h-20 w-20 text-primary mx-auto animate-pulse" />
                <p className="text-lg font-semibold text-foreground">Our Journey</p>
                <p className="text-sm text-muted-foreground max-w-xs">
                  [Company Timeline Visualization - Add your Spline model here]
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="container space-y-12 py-8 md:py-12 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center mb-12">
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-5xl gradient-text">Our Values</h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              The principles that guide everything we do at AgentForge.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <GlassCard className="p-8 text-center" highlight>
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/20 backdrop-blur-sm mb-6 mx-auto">
                <Lightbulb className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Innovation</h3>
              <p className="text-muted-foreground">
                We constantly push the boundaries of what's possible with AI, developing cutting-edge solutions that
                solve real business problems.
              </p>
            </GlassCard>

            <GlassCard className="p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20 backdrop-blur-sm mb-6 mx-auto">
                <Heart className="h-8 w-8 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Accessibility</h3>
              <p className="text-muted-foreground">
                AI should be available to everyone. We make complex technology simple and affordable for businesses of
                all sizes.
              </p>
            </GlassCard>

            <GlassCard className="p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-500/20 backdrop-blur-sm mb-6 mx-auto">
                <Award className="h-8 w-8 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Excellence</h3>
              <p className="text-muted-foreground">
                We maintain the highest standards in everything we do, from code quality to customer support and agent
                performance.
              </p>
            </GlassCard>
          </div>
        </section>

        <section className="container space-y-12 py-8 md:py-12 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center mb-12">
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-5xl gradient-text">Meet Our Team</h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              The brilliant minds behind AgentForge's AI revolution.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <GlassCard className="p-6 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-blue-500/30 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Users className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="font-bold text-lg mb-2">Sarah Chen</h3>
              <p className="text-sm text-primary mb-2">CEO & Co-Founder</p>
              <p className="text-xs text-muted-foreground">
                Former AI researcher at Stanford. 10+ years in machine learning and business automation.
              </p>
            </GlassCard>

            <GlassCard className="p-6 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500/20 to-teal-500/20 backdrop-blur-sm border border-green-500/30 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Users className="h-8 w-8 text-green-400" />
              </div>
              <h3 className="font-bold text-lg mb-2">Marcus Rodriguez</h3>
              <p className="text-sm text-primary mb-2">CTO & Co-Founder</p>
              <p className="text-xs text-muted-foreground">
                Ex-Google engineer specializing in distributed systems and AI infrastructure at scale.
              </p>
            </GlassCard>

            <GlassCard className="p-6 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Users className="h-8 w-8 text-purple-400" />
              </div>
              <h3 className="font-bold text-lg mb-2">Elena Kowalski</h3>
              <p className="text-sm text-primary mb-2">Head of AI Research</p>
              <p className="text-xs text-muted-foreground">
                PhD in Natural Language Processing. Leading expert in conversational AI and agent behavior.
              </p>
            </GlassCard>

            <GlassCard className="p-6 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-500/30 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Users className="h-8 w-8 text-orange-400" />
              </div>
              <h3 className="font-bold text-lg mb-2">David Kim</h3>
              <p className="text-sm text-primary mb-2">VP of Product</p>
              <p className="text-xs text-muted-foreground">
                Former product lead at Microsoft. Expert in user experience design and enterprise software.
              </p>
            </GlassCard>
          </div>
        </section>

        <section className="container space-y-12 py-8 md:py-12 lg:py-24">
          <GlassCard className="p-12" highlight>
            <div className="grid gap-8 lg:grid-cols-2 items-center">
              <div className="space-y-6">
                <div className="flex items-center space-x-2">
                  <Target className="h-8 w-8 text-primary" />
                  <h2 className="font-heading text-3xl sm:text-4xl gradient-text">Our Mission</h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To democratize artificial intelligence by making sophisticated AI agents accessible, affordable, and
                  easy to deploy for businesses of all sizes.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We believe that every business should have access to the transformative power of AI, regardless of
                  their technical expertise or budget constraints.
                </p>
              </div>
              <div className="w-full h-64 bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur-sm border border-primary/20 rounded-xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
                <div className="text-center space-y-3 relative z-10">
                  <Target className="h-16 w-16 text-primary mx-auto animate-pulse" />
                  <p className="text-lg font-semibold text-foreground">Our Vision</p>
                  <p className="text-sm text-muted-foreground max-w-xs">
                    [Mission Visualization - Add your Spline model here]
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>
        </section>

        <section className="container py-8 md:py-12 lg:py-24">
          <GlassCard className="mx-auto max-w-[58rem] p-8" highlight>
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div className="max-w-[32rem] space-y-2">
                <h2 className="text-3xl font-bold tracking-tight gradient-text">Join Our Journey</h2>
                <p className="text-muted-foreground">
                  Ready to be part of the AI revolution? Whether you're looking to deploy agents or join our team, we'd
                  love to hear from you.
                </p>
              </div>
              <div className="flex gap-4">
                <Button size="lg" className="bg-primary/90 backdrop-blur-sm">
                  Get Started
                </Button>
                <Button size="lg" variant="outline" className="glass-button bg-transparent">
                  Careers
                </Button>
              </div>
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
