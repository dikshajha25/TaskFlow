import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json()

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 }
      )
    }

    // Create Stripe customer if keys are available
    let stripeCustomerId = null
    if (process.env.STRIPE_SECRET_KEY) {
      try {
        const { stripe } = await import("@/lib/stripe")
        const stripeCustomer = await stripe.customers.create({
          email,
          name,
        })
        stripeCustomerId = stripeCustomer.id
      } catch (error) {
        console.log("Stripe not configured, continuing without")
      }
    }

    // Create user in database
    const user = await db.user.create({
      data: {
        name,
        email,
        stripeCustomerId,
      }
    })

    return NextResponse.json(
      { message: "User created successfully", userId: user.id },
      { status: 201 }
    )
  } catch (error) {
    console.error("Signup error:", error)
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}