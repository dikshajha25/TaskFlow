"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface ProFeatureProps {
  title: string
  description: string
  children?: React.ReactNode
}

export function ProFeature({ title, description, children }: ProFeatureProps) {
  return (
    <Card className="relative">
      <div className="absolute inset-0 bg-gray-50/50 rounded-lg flex items-center justify-center">
        <div className="text-center p-6">
          <h3 className="text-lg font-semibold mb-2">{title}</h3>
          <p className="text-muted-foreground mb-4">{description}</p>
          <Link href="/pricing">
            <Button>Upgrade to Pro</Button>
          </Link>
        </div>
      </div>
      <div className="opacity-30 pointer-events-none">
        {children}
      </div>
    </Card>
  )
}