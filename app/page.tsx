import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <main className="min-h-screen bg-black flex flex-col">
      <Hero />
      <Services />
    </main>
  );
}
