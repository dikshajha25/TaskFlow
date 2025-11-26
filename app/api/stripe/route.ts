import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { db } from "@/lib/db"
import { getStripeSession } from "@/lib/stripe"

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      )
    }

    const user = await db.user.findUnique({
      where: { id: session.user.id }
    })

    if (!user || !user.stripeCustomerId) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      )
    }

    const checkoutUrl = await getStripeSession({
      priceId: process.env.STRIPE_PRICE_ID_PRO!,
      domainUrl: process.env.NEXTAUTH_URL!,
      customerId: user.stripeCustomerId,
    })

    return NextResponse.json({ url: checkoutUrl })
  } catch (error) {
    console.error("Stripe checkout error:", error)
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}