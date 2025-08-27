"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Cog, Database, Mail, RefreshCw, Calendar } from "lucide-react"

const workflowTypes = {
  email: {
    icon: Mail,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    name: "Email Automation",
  },
  data: {
    icon: Database,
    color: "text-green-600",
    bgColor: "bg-green-50",
    name: "Data Processing",
  },
  scheduling: {
    icon: Calendar,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    name: "Task Scheduling",
  },
}

export default function AdaptationDemo() {
  const [baseWorkflow, setBaseWorkflow] = useState(
    "When a new customer signs up, send them a welcome email and add them to our CRM system.",
  )
  const [isGenerating, setIsGenerating] = useState(false)
  const [automatedWorkflows, setAutomatedWorkflows] = useState({
    email: "",
    data: "",
    scheduling: "",
  })

  const handleGenerate = () => {
    setIsGenerating(true)

    setTimeout(() => {
      setAutomatedWorkflows({
        email: `📧 Email Sequence Automation:
        
1. Trigger: New customer signup detected
2. Send welcome email with personalized greeting
3. Wait 24 hours → Send onboarding guide
4. Wait 3 days → Send feature highlights email
5. Wait 7 days → Request feedback survey
6. Add to appropriate email nurture sequence based on signup source`,
        data: `🗄️ CRM Data Processing:
        
1. Extract customer data from signup form
2. Validate email address and phone number
3. Enrich profile with social media data
4. Assign customer segment based on company size
5. Create contact record in CRM
6. Set up automated lead scoring
7. Trigger sales team notification if high-value lead`,
        scheduling: `📅 Task & Follow-up Scheduling:
        
1. Schedule onboarding call within 48 hours
2. Create calendar reminder for account manager
3. Set up automated check-in tasks at 30, 60, 90 days
4. Schedule renewal reminder 30 days before contract end
5. Create recurring health score evaluation tasks
6. Auto-assign tasks based on customer tier and needs`,
      })
      setIsGenerating(false)
    }, 1500)
  }

  const handleReset = () => {
    setBaseWorkflow("When a new customer signs up, send them a welcome email and add them to our CRM system.")
    setAutomatedWorkflows({
      email: "",
      data: "",
      scheduling: "",
    })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Workflow Automation</CardTitle>
          <CardDescription>
            Describe your business process and our AI agent will create automated workflows
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium mb-2">Business Process Description</h3>
              <Textarea
                placeholder="Describe your business process here..."
                value={baseWorkflow}
                onChange={(e) => setBaseWorkflow(e.target.value)}
                rows={4}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={handleReset}>
                Reset
              </Button>
              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !baseWorkflow.trim()}
                className="flex items-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Creating Workflows...
                  </>
                ) : (
                  <>
                    <Cog className="h-4 w-4" />
                    Generate Automation
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="email">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="email" className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            Email
          </TabsTrigger>
          <TabsTrigger value="data" className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            Data
          </TabsTrigger>
          <TabsTrigger value="scheduling" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Scheduling
          </TabsTrigger>
        </TabsList>

        {Object.entries(workflowTypes).map(([workflow, style]) => {
          const Icon = style.icon
          return (
            <TabsContent key={workflow} value={workflow}>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Icon className={`h-5 w-5 ${style.color}`} />
                      {style.name}
                    </CardTitle>
                    <Badge className={`${style.bgColor} ${style.color}`}>AI Automated</Badge>
                  </div>
                  <CardDescription>Automated workflow optimized for {style.name.toLowerCase()}</CardDescription>
                </CardHeader>
                <CardContent>
                  {automatedWorkflows[workflow as keyof typeof automatedWorkflows] ? (
                    <div className="rounded-lg border p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <div className={`h-10 w-10 rounded-full ${style.bgColor} flex items-center justify-center`}>
                          <Icon className={`h-6 w-6 ${style.color}`} />
                        </div>
                        <div>
                          <p className="font-medium text-sm">Automation Agent</p>
                          <p className="text-xs text-muted-foreground">Ready to deploy</p>
                        </div>
                      </div>
                      <pre className="whitespace-pre-line text-sm">
                        {automatedWorkflows[workflow as keyof typeof automatedWorkflows]}
                      </pre>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground">
                      <Icon className={`h-12 w-12 ${style.color} mb-4 opacity-20`} />
                      <p>
                        Describe your business process and click "Generate Automation" to see the{" "}
                        {style.name.toLowerCase()} workflow
                      </p>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex justify-between text-xs text-muted-foreground">
                  <div>
                    {automatedWorkflows[workflow as keyof typeof automatedWorkflows] && (
                      <p>AI-generated workflow ready for deployment and customization</p>
                    )}
                  </div>
                </CardFooter>
              </Card>
            </TabsContent>
          )
        })}
      </Tabs>
    </div>
  )
}
