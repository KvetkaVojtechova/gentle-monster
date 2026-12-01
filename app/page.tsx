import { Anatomy } from "@/components/sections/Anatomy";
import { CollectionGrid } from "@/components/sections/CollectionGrid";
import { Hero } from "@/components/sections/Hero";

export default function Home() {
  return (
    <main>
      <Hero />
      <Anatomy />
      <CollectionGrid />
    </main>
  );
}
