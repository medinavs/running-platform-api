import { env } from "@/env";
import Stripe from "stripe";

export const stripeClient = new Stripe(env.STRIPE_SECRET_KEY, {
    appInfo: {
        name: "panrunner API",
        version: "1.0.0",
    },
    typescript: true,
    timeout: 30000,
    maxNetworkRetries: 3,
});
