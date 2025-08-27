"use client"

import { useState, useEffect } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { AlertCircle, CheckCircle, Clock, PauseCircle, PlayCircle, MessageCircle, Bot } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const initialConversationData = [
  { time: "9:00 AM", resolved: 85, pending: 10, escalated: 5 },
  { time: "10:00 AM", resolved: 80, pending: 15, escalated: 5 },
  { time: "11:00 AM", resolved: 75, pending: 20, escalated: 5 },
  { time: "12:00 PM", resolved: 70, pending: 25, escalated: 5 },
  { time: "1:00 PM", resolved: 65, pending: 30, escalated: 5 },
  { time: "2:00 PM", resolved: 60, pending: 30, escalated: 10 },
]

const initialConversations = [
  {
    id: 1,
    customer: "Sarah M.",
    query: "How do I reset my password?",
    status: "resolved",
    agent: "CustomerBot",
    satisfaction: 5,
  },
  {
    id: 2,
    customer: "John D.",
    query: "What are your business hours?",
    status: "resolved",
    agent: "InfoBot",
    satisfaction: 4,
  },
  {
    id: 3,
    customer: "Lisa K.",
    query: "I need help with a complex billing issue",
    status: "escalated",
    agent: "SupportBot",
    reason: "Complex issue requiring human intervention",
  },
]

export default function SentimentDemo() {
  const [conversationData, setConversationData] = useState(initialConversationData)
  const [conversations, setConversations] = useState(initialConversations)
  const [autoEscalate, setAutoEscalate] = useState(true)
  const [complexityThreshold, setComplexityThreshold] = useState(75)
  const [isSimulating, setIsSimulating] = useState(false)
  const [currentTime, setCurrentTime] = useState("2:00 PM")

  useEffect(() => {
    if (!isSimulating) return

    const interval = setInterval(() => {
      setCurrentTime((prevTime) => {
        const hour = Number.parseInt(prevTime.split(":")[0])
        const isPM = prevTime.includes("PM")
        let newHour = hour

        if (hour === 12 && !isPM) {
          return "1:00 PM"
        } else if (hour === 12 && isPM) {
          return "1:00 AM"
        } else if (hour === 11 && isPM) {
          return "12:00 AM"
        } else if (hour === 11 && !isPM) {
          return "12:00 PM"
        } else {
          newHour = hour + 1
          return `${newHour}:00 ${isPM ? "PM" : "AM"}`
        }
      })

      setConversationData((prevData) => {
        const newData = [...prevData]
        const lastEntry = newData[newData.length - 1]

        const newEntry = {
          time: currentTime,
          resolved: Math.max(50, lastEntry.resolved - 5),
          pending: Math.min(40, lastEntry.pending + 5),
          escalated: Math.min(20, lastEntry.escalated + 2),
        }

        return [...newData.slice(1), newEntry]
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [isSimulating, currentTime])

  useEffect(() => {
    if (!autoEscalate) return

    const latestData = conversationData[conversationData.length - 1]

    if (latestData.escalated > 15) {
      setConversations((prevConversations) => {
        return prevConversations.map((conv) => {
          if (conv.status === "pending" && Math.random() > 0.5) {
            return { ...conv, status: "escalated", reason: "High complexity detected by AI agent" }
          }
          return conv
        })
      })
    }
  }, [conversationData, autoEscalate, complexityThreshold])

  const toggleSimulation = () => {
    setIsSimulating(!isSimulating)
  }

  const resetDemo = () => {
    setConversationData(initialConversationData)
    setConversations(initialConversations)
    setCurrentTime("2:00 PM")
    setIsSimulating(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row">
        <Card className="flex-1">
          <CardHeader>
            <CardTitle>Conversational Agent Dashboard</CardTitle>
            <CardDescription>Real-time performance tracking of AI customer service agents</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={conversationData} stackOffset="expand" barSize={20}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis tickFormatter={(tick) => `${tick}%`} />
                  <Tooltip formatter={(value) => `${value}%`} />
                  <Bar dataKey="resolved" name="Resolved" fill="#10b981" />
                  <Bar dataKey="pending" name="Pending" fill="#f59e0b" />
                  <Bar dataKey="escalated" name="Escalated" fill="#ef4444" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>Current Time: {currentTime}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleSimulation}
                  className="flex items-center gap-1 bg-transparent"
                >
                  {isSimulating ? (
                    <>
                      <PauseCircle className="h-4 w-4" /> Pause
                    </>
                  ) : (
                    <>
                      <PlayCircle className="h-4 w-4" /> Simulate
                    </>
                  )}
                </Button>
                <Button variant="outline" size="sm" onClick={resetDemo}>
                  Reset
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <Card className="flex-1">
          <CardHeader>
            <CardTitle>Active Conversations</CardTitle>
            <CardDescription>Current customer interactions handled by AI agents</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {conversations.map((conv) => (
                <div key={conv.id} className="rounded-lg border p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">
                        <Bot className="h-3 w-3 mr-1" />
                        {conv.agent}
                      </Badge>
                      <span className="text-sm font-medium">{conv.customer}</span>
                    </div>
                    <Badge
                      variant={
                        conv.status === "resolved"
                          ? "default"
                          : conv.status === "escalated"
                            ? "destructive"
                            : "secondary"
                      }
                    >
                      {conv.status === "resolved" ? (
                        <div className="flex items-center gap-1">
                          <CheckCircle className="h-3 w-3" />
                          <span>Resolved</span>
                        </div>
                      ) : conv.status === "escalated" ? (
                        <div className="flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" />
                          <span>Escalated</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1">
                          <MessageCircle className="h-3 w-3" />
                          <span>Pending</span>
                        </div>
                      )}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm">{conv.query}</p>
                  {conv.satisfaction && (
                    <div className="mt-2 flex items-center gap-1 text-xs text-green-600">
                      <span>Satisfaction: {conv.satisfaction}/5 ⭐</span>
                    </div>
                  )}
                  {conv.reason && (
                    <div className="mt-2 flex items-center gap-1 text-xs text-red-500">
                      <AlertCircle className="h-3 w-3" />
                      <span>{conv.reason}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="flex-1">
          <CardHeader>
            <CardTitle>Agent Settings</CardTitle>
            <CardDescription>Configure AI agent behavior and escalation rules</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="auto-escalate">Auto-escalate complex queries</Label>
                  <Switch id="auto-escalate" checked={autoEscalate} onCheckedChange={setAutoEscalate} />
                </div>
                <p className="text-xs text-muted-foreground">
                  Automatically escalate conversations when AI agent detects complexity beyond its capabilities
                </p>
              </div>

              <div className="space-y-2">
                <Label>Complexity threshold ({complexityThreshold}%)</Label>
                <Slider
                  value={[complexityThreshold]}
                  min={50}
                  max={90}
                  step={5}
                  onValueChange={(value) => setComplexityThreshold(value[0])}
                />
                <p className="text-xs text-muted-foreground">
                  Escalate to human agents when query complexity exceeds this threshold
                </p>
              </div>

              <div className="rounded-md bg-muted p-3">
                <h4 className="font-medium">How it works</h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  Our conversational agents use natural language processing to understand customer queries, provide
                  accurate responses, and seamlessly escalate complex issues to human agents when needed.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
