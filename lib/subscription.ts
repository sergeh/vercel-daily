import "server-only";
import { cookies } from "next/headers";
import { cache } from "react";
import { SUBSCRIPTION_COOKIE } from "./constants";
import { getSubscription } from "./data";

export const isSubscribed = cache(async () => {
  const token = (await cookies()).get(SUBSCRIPTION_COOKIE)?.value;
  if (!token) return false;
  try {
    const subscription = await getSubscription(token);
    return subscription?.status === "active";
  } catch {
    return false;
  }
});
