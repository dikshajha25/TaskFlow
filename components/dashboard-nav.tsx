"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Overview", href: "/dashboard" },
  { name: "Clients", href: "/dashboard/clients" },
  { name: "Projects", href: "/dashboard/projects" },
  { name: "Tasks", href: "/dashboard/tasks" },
  { name: "Reports", href: "/dashboard/reports" },
  { name: "Settings", href: "/dashboard/settings" },
]

export function DashboardNav() {
  const pathname = usePathname()

  return (
    <div className="flex h-16 items-center px-4 border-b">
      <div className="flex items-center space-x-4">
        <Link href="/dashboard" className="text-xl font-bold text-blue-600">
          TaskFlow
        </Link>
      </div>
      
      <nav className="flex items-center space-x-6 mx-6">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === item.href
                ? "text-black"
                : "text-muted-foreground"
            )}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="ml-auto">
        <Button
          variant="ghost"
          onClick={() => signOut({ callbackUrl: "/" })}
        >
          Sign Out
        </Button>
      </div>
    </div>
  )
}