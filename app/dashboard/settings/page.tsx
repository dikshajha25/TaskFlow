import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { getUserSubscriptionPlan } from "@/lib/subscription"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default async function SettingsPage() {
  const session = await getServerSession(authOptions)
  const subscriptionPlan = await getUserSubscriptionPlan(session!.user!.id!)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and subscription.
        </p>
      </div>

      {/* Account Information */}
      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
          <CardDescription>
            Your account details and preferences.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Name</label>
              <p className="text-muted-foreground">{session?.user?.name || "Not provided"}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <p className="text-muted-foreground">{session?.user?.email}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Subscription */}
      <Card>
        <CardHeader>
          <CardTitle>Subscription</CardTitle>
          <CardDescription>
            Manage your billing and subscription plan.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-medium">Current Plan:</span>
                <Badge variant={subscriptionPlan.isPro ? "default" : "secondary"}>
                  {subscriptionPlan.isPro ? "Pro" : "Free"}
                </Badge>
              </div>
              {subscriptionPlan.isPro && subscriptionPlan.stripeCurrentPeriodEnd && (
                <p className="text-sm text-muted-foreground mt-1">
                  Renews on {subscriptionPlan.stripeCurrentPeriodEnd.toLocaleDateString()}
                </p>
              )}
            </div>
            <div>
              {!subscriptionPlan.isPro ? (
                <form action="/api/stripe" method="POST">
                  <Button type="submit">Upgrade to Pro</Button>
                </form>
              ) : (
                <Button variant="outline">Manage Billing</Button>
              )}
            </div>
          </div>

          <div className="border-t pt-4">
            <h4 className="font-medium mb-2">Plan Features</h4>
            {subscriptionPlan.isPro ? (
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Unlimited clients and projects</li>
                <li>• Advanced task management</li>
                <li>• Team collaboration</li>
                <li>• Priority support</li>
                <li>• Export reports</li>
              </ul>
            ) : (
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Up to 3 clients</li>
                <li>• Up to 5 projects</li>
                <li>• Basic task management</li>
                <li>• Dashboard analytics</li>
                <li>• Email support</li>
              </ul>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="text-red-600">Danger Zone</CardTitle>
          <CardDescription>
            Irreversible and destructive actions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive">Delete Account</Button>
        </CardContent>
      </Card>
    </div>
  )
}