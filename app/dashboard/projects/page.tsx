import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { db } from "@/lib/db"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatDate, formatCurrency } from "@/lib/utils"

async function getProjects(userId: string) {
  return await db.project.findMany({
    where: { userId },
    include: {
      client: {
        select: { id: true, name: true }
      },
      tasks: {
        select: { id: true, status: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  })
}

const statusColors = {
  ACTIVE: "bg-green-100 text-green-800",
  COMPLETED: "bg-blue-100 text-blue-800",
  ON_HOLD: "bg-yellow-100 text-yellow-800",
  CANCELLED: "bg-red-100 text-red-800",
}

export default async function ProjectsPage() {
  const session = await getServerSession(authOptions)
  const projects = await getProjects(session!.user!.id!)

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-muted-foreground">
            Manage your projects and track their progress.
          </p>
        </div>
        <Link href="/dashboard/projects/new">
          <Button>New Project</Button>
        </Link>
      </div>

      {projects.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <h3 className="text-lg font-semibold mb-2">No projects yet</h3>
            <p className="text-muted-foreground mb-4">Create your first project to get started.</p>
            <Link href="/dashboard/projects/new">
              <Button>New Project</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const completedTasks = project.tasks.filter(task => task.status === 'COMPLETED').length
            const totalTasks = project.tasks.length
            
            return (
              <Card key={project.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{project.name}</CardTitle>
                      {project.client && (
                        <CardDescription>{project.client.name}</CardDescription>
                      )}
                    </div>
                    <Badge className={statusColors[project.status]}>
                      {project.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    {project.description && (
                      <p className="text-muted-foreground line-clamp-2">
                        {project.description}
                      </p>
                    )}
                    <div className="flex justify-between">
                      <span>Tasks:</span>
                      <span>{completedTasks}/{totalTasks}</span>
                    </div>
                    {project.budget && (
                      <div className="flex justify-between">
                        <span>Budget:</span>
                        <span>{formatCurrency(project.budget)}</span>
                      </div>
                    )}
                    {project.endDate && (
                      <div className="flex justify-between">
                        <span>Due:</span>
                        <span>{formatDate(project.endDate)}</span>
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground">
                      Created {formatDate(project.createdAt)}
                    </p>
                  </div>
                  <div className="mt-4 flex space-x-2">
                    <Link href={`/dashboard/projects/${project.id}`}>
                      <Button variant="outline" size="sm">View</Button>
                    </Link>
                    <Link href={`/dashboard/projects/${project.id}/edit`}>
                      <Button variant="outline" size="sm">Edit</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}