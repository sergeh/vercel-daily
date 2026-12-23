"use server";

import { updateTag } from "next/cache";
import { cookies } from "next/headers";
import { SUBSCRIPTION_COOKIE } from "./constants";
import {
  activateSubscription,
  cancelSubscription,
  createSubscription,
} from "./data";

export async function subscribe() {
  const token = await createSubscription();
  await activateSubscription(token);
  updateTag(`subscription-${token}`);
  (await cookies()).set(SUBSCRIPTION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
  });
}

export async function unsubscribe() {
  const store = await cookies();
  const token = store.get(SUBSCRIPTION_COOKIE)?.value;
  if (token) {
    await cancelSubscription(token);
    updateTag(`subscription-${token}`);
  }
  store.delete(SUBSCRIPTION_COOKIE);
}
