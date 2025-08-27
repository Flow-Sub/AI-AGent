"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import SentimentDemo from "@/components/demos/sentiment-demo"
import AdaptationDemo from "@/components/demos/adaptation-demo"
import TrendDemo from "@/components/demos/trend-demo"

export default function DemoSection() {
  return (
    <div className="w-full max-w-5xl mx-auto border rounded-lg shadow-sm overflow-hidden">
      <Tabs defaultValue="conversational" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="conversational">Conversational Agent</TabsTrigger>
          <TabsTrigger value="automation">Automation Agent</TabsTrigger>
          <TabsTrigger value="analytics">Analytics Agent</TabsTrigger>
        </TabsList>
        <TabsContent value="conversational" className="p-4">
          <SentimentDemo />
        </TabsContent>
        <TabsContent value="automation" className="p-4">
          <AdaptationDemo />
        </TabsContent>
        <TabsContent value="analytics" className="p-4">
          <TrendDemo />
        </TabsContent>
      </Tabs>
    </div>
  )
}
