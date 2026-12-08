import type { Metadata } from "next";

import { FeedbackForm } from "@/features/feedback";

export const metadata: Metadata = {
  title: "Feedback",
};

/** Server Component route mounting the feature through its public barrel. */
export default function FeedbackPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-50 p-8 dark:bg-black">
      <FeedbackForm />
    </main>
  );
}
