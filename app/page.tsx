import Link from "next/link"
import { ArrowRight, Bot, Brain, Cog, Zap } from "lucide-react"
import Spline from '@splinetool/react-spline'

import { Button } from "@/components/ui/button"
import DemoSection from "@/components/demo-section"
import { GradientBackground } from "@/components/ui/gradient-background"
import { GlassCard } from "@/components/ui/glass-card"
import { SoundWaveAnimation } from "@/components/ui/sound-wave-animation"

export default function Home() {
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
                href="#features"
                className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Features
              </Link>
              <Link
                href="#demo"
                className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Demo
              </Link>
              <Link
                href="#pricing"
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
        <section className="relative space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32 overflow-hidden">
          <SoundWaveAnimation className="top-1/2 -translate-y-1/2" />
          <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center relative z-10">
            <div className="rounded-full bg-primary/10 backdrop-blur-sm px-4 py-1.5 text-sm font-medium text-primary border border-primary/20">
              Introducing AgentForge
            </div>
            <div className="hero-glow">
              <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl gradient-text">
                Custom AI Agents for Every Business
              </h1>
            </div>
            <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8 glass-effect p-4 rounded-lg">
              Build, deploy, and scale intelligent AI agents tailored to your specific business needs. From customer
              service to data analysis, our platform creates agents that work 24/7.
            </p>
            <div className="w-full max-w-xl h-96 bg-white/5 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center my-8">
              <Spline scene="https://prod.spline.design/TI8UeOhZ9NGVbo8x/scene.splinecode" />
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <Button size="lg" className="bg-primary/90 backdrop-blur-sm" asChild>
                <Link href="#demo">
                  Try Interactive Demo <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="glass-button bg-transparent" asChild>
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>
        <section id="features" className="container space-y-6 py-8 md:py-12 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl gradient-text">
              Intelligent Agent Capabilities
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Our platform offers three core AI agent types to revolutionize how your business operates and serves
              customers.
            </p>
          </div>
          <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
            <GlassCard className="p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 backdrop-blur-sm">
                <Brain className="h-6 w-6 text-primary" />
              </div>
              <div className="space-y-2 pt-6">
                <h3 className="font-bold">Conversational Agents</h3>
                <p className="text-sm text-muted-foreground">
                  Deploy intelligent chatbots that understand context, maintain conversation flow, and provide
                  personalized responses across all channels.
                </p>
              </div>
            </GlassCard>
            <GlassCard className="p-6" highlight>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 backdrop-blur-sm">
                <Cog className="h-6 w-6 text-primary" />
              </div>
              <div className="space-y-2 pt-6">
                <h3 className="font-bold">Automation Agents</h3>
                <p className="text-sm text-muted-foreground">
                  Create agents that handle complex workflows, integrate with your existing tools, and automate
                  repetitive business processes.
                </p>
              </div>
            </GlassCard>
            <GlassCard className="p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 backdrop-blur-sm">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <div className="space-y-2 pt-6">
                <h3 className="font-bold">Analytics Agents</h3>
                <p className="text-sm text-muted-foreground">
                  Build agents that analyze data patterns, generate insights, and provide real-time business
                  intelligence with natural language explanations.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>
        <section id="demo" className="container space-y-8 py-12 md:py-16 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl gradient-text">
              Experience AI Agents in Action
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Interact with our live AI agent demonstrations. See how conversational, automation, and analytics agents
              can transform your business operations in real-time.
            </p>
            {/* <div className="w-full max-w-lg h-80 bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur-sm border border-primary/20 rounded-xl flex items-center justify-center my-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
              <Spline scene="https://prod.spline.design/Sn0Z4pRRIg8T8Bdr/scene.splinecode" />
            </div> */}
          </div>
          <div className="glass-card p-1">
            <DemoSection />
          </div>
        </section>
        <section id="pricing" className="container space-y-6 py-8 md:py-12 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl gradient-text">
              Simple, Transparent Pricing
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Choose the plan that fits your AI agent deployment needs.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <GlassCard className="p-6">
              <div className="space-y-2">
                <h3 className="font-bold text-xl">Starter</h3>
                <p className="text-muted-foreground">Perfect for small businesses and startups</p>
              </div>
              <div className="mt-4 flex items-baseline text-3xl font-bold">
                $99<span className="ml-1 text-base font-medium text-muted-foreground">/month</span>
              </div>
              <ul className="mt-6 space-y-3">
                <li className="flex items-center">
                  <Bot className="mr-2 h-4 w-4 text-primary" />
                  <span>Up to 3 custom AI agents</span>
                </li>
                <li className="flex items-center">
                  <Bot className="mr-2 h-4 w-4 text-primary" />
                  <span>Basic conversation flows</span>
                </li>
                <li className="flex items-center">
                  <Bot className="mr-2 h-4 w-4 text-primary" />
                  <span>Standard integrations</span>
                </li>
              </ul>
              <Button className="mt-8 bg-primary/90 backdrop-blur-sm w-full">Get Started</Button>
            </GlassCard>
            <GlassCard className="p-6 relative" highlight>
              <div className="absolute -top-4 left-0 right-0 mx-auto w-fit rounded-full bg-primary/80 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-primary-foreground">
                Popular
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-xl">Professional</h3>
                <p className="text-muted-foreground">For growing businesses and teams</p>
              </div>
              <div className="mt-4 flex items-baseline text-3xl font-bold">
                $299<span className="ml-1 text-base font-medium text-muted-foreground">/month</span>
              </div>
              <ul className="mt-6 space-y-3">
                <li className="flex items-center">
                  <Bot className="mr-2 h-4 w-4 text-primary" />
                  <span>Up to 10 custom AI agents</span>
                </li>
                <li className="flex items-center">
                  <Bot className="mr-2 h-4 w-4 text-primary" />
                  <span>Advanced automation workflows</span>
                </li>
                <li className="flex items-center">
                  <Bot className="mr-2 h-4 w-4 text-primary" />
                  <span>Premium integrations</span>
                </li>
                <li className="flex items-center">
                  <Bot className="mr-2 h-4 w-4 text-primary" />
                  <span>Analytics & reporting</span>
                </li>
              </ul>
              <Button className="mt-8 bg-primary/90 backdrop-blur-sm w-full">Get Started</Button>
            </GlassCard>
            <GlassCard className="p-6">
              <div className="space-y-2">
                <h3 className="font-bold text-xl">Enterprise</h3>
                <p className="text-muted-foreground">For large organizations and agencies</p>
              </div>
              <div className="mt-4 flex items-baseline text-3xl font-bold">
                $799<span className="ml-1 text-base font-medium text-muted-foreground">/month</span>
              </div>
              <ul className="mt-6 space-y-3">
                <li className="flex items-center">
                  <Bot className="mr-2 h-4 w-4 text-primary" />
                  <span>Unlimited custom AI agents</span>
                </li>
                <li className="flex items-center">
                  <Bot className="mr-2 h-4 w-4 text-primary" />
                  <span>White-label solutions</span>
                </li>
                <li className="flex items-center">
                  <Bot className="mr-2 h-4 w-4 text-primary" />
                  <span>Custom model training</span>
                </li>
                <li className="flex items-center">
                  <Bot className="mr-2 h-4 w-4 text-primary" />
                  <span>Dedicated support team</span>
                </li>
                <li className="flex items-center">
                  <Bot className="mr-2 h-4 w-4 text-primary" />
                  <span>On-premise deployment</span>
                </li>
              </ul>
              <Button className="mt-8 bg-primary/90 backdrop-blur-sm w-full">Contact Sales</Button>
            </GlassCard>
          </div>
        </section>
        <section className="container py-8 md:py-12 lg:py-24">
          <GlassCard className="mx-auto max-w-[58rem] p-8" highlight>
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div className="max-w-[32rem] space-y-2">
                <h2 className="text-3xl font-bold tracking-tight gradient-text">
                  Ready to deploy your first AI agent?
                </h2>
                <p className="text-muted-foreground">
                  Get started with AgentForge today and transform how your business operates with intelligent
                  automation.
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