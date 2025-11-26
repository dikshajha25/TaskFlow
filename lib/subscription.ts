import { db } from "@/lib/db"

export async function getUserSubscriptionPlan(userId: string) {
  const user = await db.user.findFirst({
    where: {
      id: userId,
    },
    select: {
      stripeSubscriptionId: true,
      stripeCurrentPeriodEnd: true,
      stripePriceId: true,
      stripeCustomerId: true,
    },
  })

  if (!user) {
    throw new Error("User not found")
  }

  const isPro =
    user.stripePriceId &&
    user.stripeCurrentPeriodEnd?.getTime()! + 86_400_000 > Date.now()

  return {
    ...user,
    isPro: !!isPro,
    isCanceled:
      user.stripePriceId && user.stripeCurrentPeriodEnd?.getTime()! + 86_400_000 < Date.now(),
  }
}