import { isSubscribed } from "@/lib/subscription";
import { SubscribeForm, SubscriptionToggle } from "./subscription-toggle";

export { SubscribeForm };

export async function SubscriptionStatus() {
  return <SubscriptionToggle subscribed={await isSubscribed()} />;
}
