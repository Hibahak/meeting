"use client"

import { LucideIcon } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface ModuleOption {
  label: string
  onClick?: () => void
}

interface ModuleCardProps {
  title: string
  description: string
  icon: LucideIcon
  options: ModuleOption[]
  onClick?: () => void
}

export function ModuleCard({
  title,
  description,
  icon: Icon,
  options,
  onClick,
}: ModuleCardProps) {
  return (
    <Card
      className="group relative cursor-pointer overflow-hidden border-border/50 bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
      onClick={onClick}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <CardHeader className="pb-4">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </div>
        <CardTitle className="text-xl font-semibold">{title}</CardTitle>
        <CardDescription className="text-muted-foreground">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {options.map((option, index) => (
          <Button
            key={index}
            variant="outline"
            className="w-full justify-start rounded-lg border-border/50 text-left hover:bg-primary/5 hover:text-primary hover:border-primary/30"
            onClick={(e) => {
              e.stopPropagation()
              option.onClick?.()
            }}
          >
            {option.label}
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}
