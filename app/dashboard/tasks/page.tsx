import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { db } from "@/lib/db"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatDate } from "@/lib/utils"

async function getTasks(userId: string) {
  return await db.task.findMany({
    where: { userId },
    include: {
      project: {
        select: { id: true, name: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  })
}

const statusColors = {
  TODO: "bg-gray-100 text-gray-800",
  IN_PROGRESS: "bg-blue-100 text-blue-800",
  COMPLETED: "bg-green-100 text-green-800",
}

const priorityColors = {
  LOW: "bg-green-100 text-green-800",
  MEDIUM: "bg-yellow-100 text-yellow-800",
  HIGH: "bg-orange-100 text-orange-800",
  URGENT: "bg-red-100 text-red-800",
}

export default async function TasksPage() {
  const session = await getServerSession(authOptions)
  const tasks = await getTasks(session!.user!.id!)

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Tasks</h1>
          <p className="text-muted-foreground">
            Manage and track all your tasks across projects.
          </p>
        </div>
        <Link href="/dashboard/tasks/new">
          <Button>New Task</Button>
        </Link>
      </div>

      {tasks.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <h3 className="text-lg font-semibold mb-2">No tasks yet</h3>
            <p className="text-muted-foreground mb-4">Create your first task to get started.</p>
            <Link href="/dashboard/tasks/new">
              <Button>New Task</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <Card key={task.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{task.title}</CardTitle>
                    <CardDescription>
                      Project: {task.project.name}
                    </CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Badge className={statusColors[task.status]}>
                      {task.status.replace('_', ' ')}
                    </Badge>
                    <Badge className={priorityColors[task.priority]}>
                      {task.priority}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {task.description && (
                    <p className="text-muted-foreground">{task.description}</p>
                  )}
                  <div className="flex justify-between text-sm">
                    {task.dueDate && (
                      <span className={`${new Date(task.dueDate) < new Date() ? 'text-red-600' : 'text-muted-foreground'}`}>
                        Due: {formatDate(task.dueDate)}
                      </span>
                    )}
                    <span className="text-muted-foreground">
                      Created {formatDate(task.createdAt)}
                    </span>
                  </div>
                  <div className="flex space-x-2 mt-4">
                    <Link href={`/dashboard/tasks/${task.id}`}>
                      <Button variant="outline" size="sm">View</Button>
                    </Link>
                    <Link href={`/dashboard/tasks/${task.id}/edit`}>
                      <Button variant="outline" size="sm">Edit</Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}