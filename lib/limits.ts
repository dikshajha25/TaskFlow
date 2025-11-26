import { db } from "@/lib/db"
import { getUserSubscriptionPlan } from "@/lib/subscription"

export async function checkLimits(userId: string, type: 'client' | 'project') {
  const subscription = await getUserSubscriptionPlan(userId)
  
  if (subscription.isPro) {
    return { allowed: true, limit: Infinity, current: 0 }
  }

  // Free plan limits
  const limits = {
    client: 3,
    project: 5
  }

  const current = await db[type].count({
    where: { userId }
  })

  return {
    allowed: current < limits[type],
    limit: limits[type],
    current
  }
}