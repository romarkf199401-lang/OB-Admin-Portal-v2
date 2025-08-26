import { redirect } from "next/navigation";

export default function Home() {
  redirect("/login"); // Send user to login first
}
