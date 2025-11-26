import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { db } from "@/lib/db"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardCharts } from "@/components/dashboard-charts"

async function getDashboardData(userId: string) {
  const [clients, projects, tasks, tasksToday] = await Promise.all([
    db.client.count({ where: { userId } }),
    db.project.count({ where: { userId } }),
    db.task.count({ where: { userId } }),
    db.task.count({
      where: {
        userId,
        dueDate: {
          gte: new Date(new Date().setHours(0, 0, 0, 0)),
          lt: new Date(new Date().setHours(23, 59, 59, 999)),
        },
      },
    }),
  ])

  const tasksByStatus = await db.task.groupBy({
    by: ['status'],
    where: { userId },
    _count: { status: true },
  })

  const projectsByStatus = await db.project.groupBy({
    by: ['status'],
    where: { userId },
    _count: { status: true },
  })

  return {
    clients,
    projects,
    tasks,
    tasksToday,
    tasksByStatus: tasksByStatus.map(item => ({
      name: item.status,
      value: item._count.status,
    })),
    projectsByStatus: projectsByStatus.map(item => ({
      name: item.status,
      value: item._count.status,
    })),
  }
}

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  const data = await getDashboardData(session!.user!.id!)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's what's happening with your projects.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.clients}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.projects}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.tasks}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasks Due Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.tasksToday}</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <DashboardCharts 
        tasksByStatus={data.tasksByStatus}
        projectsByStatus={data.projectsByStatus}
      />
    </div>
  )
}