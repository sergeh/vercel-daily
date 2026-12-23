"use client";

import { useActionState } from "react";
import { subscribe, unsubscribe } from "@/lib/actions";

export function SubscribeForm() {
  const [failed, action, pending] = useActionState(async () => {
    try {
      await subscribe();
      return false;
    } catch {
      return true;
    }
  }, false);

  return (
    <form action={action} className="flex flex-col items-center gap-3">
      <button
        disabled={pending}
        className="button-primary h-12 px-8 text-base"
      >
        {pending ? "Subscribing…" : "Subscribe"}
      </button>
      {failed && (
        <p role="alert" className="text-sm text-red-700">
          Could not subscribe right now. Please try again.
        </p>
      )}
    </form>
  );
}

export function SubscriptionToggle({ subscribed }: { subscribed: boolean }) {
  const [failed, action, pending] = useActionState(async () => {
    try {
      await (subscribed ? unsubscribe() : subscribe());
      return false;
    } catch {
      return true;
    }
  }, false);

  return (
    <form action={action} className="flex items-center gap-3">
      {failed && !pending && (
        <span role="alert" className="text-sm text-red-700">
          Try again
        </span>
      )}
      {subscribed && (
        <span className="hidden text-sm font-medium text-green-700 sm:inline">
          ✓ Subscribed
        </span>
      )}
      <button
        disabled={pending}
        className={subscribed ? "button-secondary" : "button-primary"}
      >
        {pending
          ? subscribed
            ? "Unsubscribing…"
            : "Subscribing…"
          : subscribed
            ? "Unsubscribe"
            : "Subscribe"}
      </button>
    </form>
  );
}
