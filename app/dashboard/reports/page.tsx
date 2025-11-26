import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { db } from "@/lib/db"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatDate } from "@/lib/utils"

async function getReportData(userId: string) {
  const [clients, projects, tasks, recentTasks] = await Promise.all([
    db.client.findMany({
      where: { userId },
      include: { projects: true }
    }),
    db.project.findMany({
      where: { userId },
      include: { tasks: true, client: true }
    }),
    db.task.findMany({
      where: { userId },
      include: { project: true }
    }),
    db.task.findMany({
      where: { userId },
      include: { project: true },
      orderBy: { createdAt: 'desc' },
      take: 10
    })
  ])

  return { clients, projects, tasks, recentTasks }
}

export default async function ReportsPage() {
  const session = await getServerSession(authOptions)
  const data = await getReportData(session!.user!.id!)

  const completedTasks = data.tasks.filter(task => task.status === 'COMPLETED').length
  const overdueTasks = data.tasks.filter(task => 
    task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'COMPLETED'
  ).length

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Reports</h1>
          <p className="text-muted-foreground">
            Generate and export reports for your projects and tasks.
          </p>
        </div>
        <Button>Export PDF</Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Total Clients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.clients.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Active Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {data.projects.filter(p => p.status === 'ACTIVE').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Completed Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedTasks}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Overdue Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overdueTasks}</div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Tasks</CardTitle>
          <CardDescription>Latest task activity across all projects</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.recentTasks.map((task) => (
              <div key={task.id} className="flex justify-between items-center border-b pb-2">
                <div>
                  <p className="font-medium">{task.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {task.project.name} • {task.status}
                  </p>
                </div>
                <div className="text-sm text-muted-foreground">
                  {formatDate(task.createdAt)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Project Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Project Summary</CardTitle>
          <CardDescription>Overview of all your projects</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.projects.map((project) => (
              <div key={project.id} className="flex justify-between items-center border-b pb-2">
                <div>
                  <p className="font-medium">{project.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {project.client?.name || 'No client'} • {project.tasks.length} tasks
                  </p>
                </div>
                <div className="text-sm">
                  <span className={`px-2 py-1 rounded text-xs ${
                    project.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                    project.status === 'COMPLETED' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}