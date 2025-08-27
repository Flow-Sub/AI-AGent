"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { ArrowUpRight, BarChart3, RefreshCw, DollarSign, Users, ShoppingCart } from "lucide-react"

const initialAnalyticsData = [
  { name: "Jan 1", Revenue: 45000, Customers: 120, Orders: 89 },
  { name: "Jan 2", Revenue: 52000, Customers: 135, Orders: 95 },
  { name: "Jan 3", Revenue: 48000, Customers: 128, Orders: 87 },
  { name: "Jan 4", Revenue: 61000, Customers: 142, Orders: 103 },
  { name: "Jan 5", Revenue: 55000, Customers: 138, Orders: 98 },
  { name: "Jan 6", Revenue: 67000, Customers: 156, Orders: 112 },
  { name: "Jan 7", Revenue: 72000, Customers: 164, Orders: 118 },
]

const businessInsights = [
  {
    metric: "Revenue",
    title: "Revenue Growth Acceleration Detected",
    description:
      "Revenue has increased 60% over the past week, driven primarily by higher-value orders and improved conversion rates.",
    impact: "High",
    recommendation: "Consider increasing marketing spend to capitalize on this momentum",
  },
  {
    metric: "Customers",
    title: "Customer Acquisition Rate Improving",
    description:
      "New customer acquisition has grown steadily, with a 37% increase in unique customers over the analysis period.",
    impact: "Medium",
    recommendation: "Focus on retention strategies to maximize customer lifetime value",
  },
  {
    metric: "Orders",
    title: "Order Volume Trending Upward",
    description: "Order frequency has increased 33%, indicating improved customer engagement and product-market fit.",
    impact: "Medium",
    recommendation: "Optimize inventory management to handle increased demand",
  },
]

export default function TrendDemo() {
  const [analyticsData, setAnalyticsData] = useState(initialAnalyticsData)
  const [selectedMetric, setSelectedMetric] = useState("Revenue")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showPrediction, setShowPrediction] = useState(false)
  const [insights, setInsights] = useState<typeof businessInsights>([])

  const handleAnalyzeData = () => {
    setIsAnalyzing(true)

    setTimeout(() => {
      const extendedData = [...analyticsData]

      // Add predicted data points
      extendedData.push({
        name: "Jan 8 (Predicted)",
        Revenue: 78000,
        Customers: 172,
        Orders: 125,
      })
      extendedData.push({
        name: "Jan 9 (Predicted)",
        Revenue: 85000,
        Customers: 180,
        Orders: 132,
      })
      extendedData.push({
        name: "Jan 10 (Predicted)",
        Revenue: 92000,
        Customers: 188,
        Orders: 140,
      })

      setAnalyticsData(extendedData)
      setShowPrediction(true)
      setInsights(businessInsights)
      setIsAnalyzing(false)
    }, 2000)
  }

  const handleReset = () => {
    setAnalyticsData(initialAnalyticsData)
    setShowPrediction(false)
    setInsights([])
  }

  const metrics = [
    { key: "Revenue", icon: DollarSign, color: "#8884d8", label: "Revenue ($)" },
    { key: "Customers", icon: Users, color: "#82ca9d", label: "Customers" },
    { key: "Orders", icon: ShoppingCart, color: "#ffc658", label: "Orders" },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Business Analytics & Predictions</CardTitle>
          <CardDescription>AI-powered analysis of your business metrics with predictive insights</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analyticsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                {metrics.map((metric) => (
                  <Line
                    key={metric.key}
                    type="monotone"
                    dataKey={metric.key}
                    stroke={metric.color}
                    strokeWidth={2}
                    activeDot={{ r: 8 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <Button variant="outline" onClick={handleReset} disabled={isAnalyzing}>
              Reset
            </Button>
            <Button onClick={handleAnalyzeData} disabled={isAnalyzing} className="flex items-center gap-2">
              {isAnalyzing ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <BarChart3 className="h-4 w-4" />
                  {showPrediction ? "Refresh Analysis" : "Analyze & Predict"}
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Key Metrics</CardTitle>
            <CardDescription>Business performance indicators with growth trends</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {metrics.map((metric) => {
                const Icon = metric.icon
                const latestValue =
                  analyticsData[analyticsData.length - 1][metric.key as keyof (typeof analyticsData)[0]]
                const previousValue =
                  analyticsData[analyticsData.length - 2][metric.key as keyof (typeof analyticsData)[0]]
                const growth = Math.round(((Number(latestValue) - Number(previousValue)) / Number(previousValue)) * 100)

                return (
                  <div
                    key={metric.key}
                    className={`cursor-pointer rounded-lg border p-4 ${selectedMetric === metric.key ? "border-primary bg-primary/5" : ""}`}
                    onClick={() => setSelectedMetric(metric.key)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icon className="h-5 w-5" style={{ color: metric.color }} />
                        <h3 className="font-medium">{metric.label}</h3>
                      </div>
                      <Badge className={growth > 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                        <ArrowUpRight className="mr-1 h-3 w-3" />
                        {growth > 0 ? "+" : ""}
                        {growth}%
                      </Badge>
                    </div>
                    <p className="mt-1 text-2xl font-bold">
                      {metric.key === "Revenue"
                        ? `$${Number(latestValue).toLocaleString()}`
                        : Number(latestValue).toLocaleString()}
                    </p>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI Insights</CardTitle>
            <CardDescription>Intelligent analysis and recommendations based on your data</CardDescription>
          </CardHeader>
          <CardContent>
            {insights.length > 0 ? (
              <div className="space-y-4">
                {insights
                  .filter((insight) => insight.metric === selectedMetric)
                  .map((insight, index) => (
                    <div key={index} className="rounded-lg border p-4">
                      <div className="flex items-center gap-2">
                        <BarChart3 className="h-5 w-5 text-blue-500" />
                        <h3 className="font-medium">{insight.title}</h3>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">{insight.description}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <Badge
                          variant="outline"
                          className={
                            insight.impact === "High" ? "bg-red-50 text-red-700" : "bg-yellow-50 text-yellow-700"
                          }
                        >
                          Impact: {insight.impact}
                        </Badge>
                      </div>
                      <div className="mt-2 p-2 bg-blue-50 rounded text-sm text-blue-700">
                        💡 <strong>Recommendation:</strong> {insight.recommendation}
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground">
                <BarChart3 className="h-12 w-12 text-blue-500 mb-4 opacity-20" />
                <p>
                  Click "Analyze & Predict" to see how our analytics agent generates insights from your business data
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
