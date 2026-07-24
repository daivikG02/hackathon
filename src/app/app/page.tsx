import { redirect } from "next/navigation";
import { DEMO_CONVERSATIONS } from "@/lib/mock-data";

export default function AppHomePage() {
  redirect(`/app/chat/${DEMO_CONVERSATIONS[0]?.id ?? "conv-maya"}`);
}
