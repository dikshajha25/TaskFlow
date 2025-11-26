import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { db } from "@/lib/db"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate } from "@/lib/utils"

async function getClients(userId: string) {
  return await db.client.findMany({
    where: { userId },
    include: {
      projects: {
        select: { id: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  })
}

export default async function ClientsPage() {
  const session = await getServerSession(authOptions)
  const clients = await getClients(session!.user!.id!)

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Clients</h1>
          <p className="text-muted-foreground">
            Manage your client relationships and information.
          </p>
        </div>
        <Link href="/dashboard/clients/new">
          <Button>Add Client</Button>
        </Link>
      </div>

      {clients.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <h3 className="text-lg font-semibold mb-2">No clients yet</h3>
            <p className="text-muted-foreground mb-4">Get started by adding your first client.</p>
            <Link href="/dashboard/clients/new">
              <Button>Add Client</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {clients.map((client) => (
            <Card key={client.id}>
              <CardHeader>
                <CardTitle className="text-lg">{client.name}</CardTitle>
                <CardDescription>{client.company}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  {client.email && (
                    <p className="text-muted-foreground">{client.email}</p>
                  )}
                  {client.phone && (
                    <p className="text-muted-foreground">{client.phone}</p>
                  )}
                  <p className="text-muted-foreground">
                    {client.projects.length} project(s)
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Added {formatDate(client.createdAt)}
                  </p>
                </div>
                <div className="mt-4 flex space-x-2">
                  <Link href={`/dashboard/clients/${client.id}`}>
                    <Button variant="outline" size="sm">View</Button>
                  </Link>
                  <Link href={`/dashboard/clients/${client.id}/edit`}>
                    <Button variant="outline" size="sm">Edit</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}