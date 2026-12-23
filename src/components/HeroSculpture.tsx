import { hero } from "@/data/site";
import LineOrb from "./sculpture/LineOrb";

export default function HeroSculpture() {
  return (
    <figure className="min-w-0 text-center">
      <LineOrb label={hero.sculpture.label} className="h-85 md:h-[min(72svh,37.5rem)]" />
      <figcaption className="text-sm text-secondary">{hero.sculpture.caption}</figcaption>
    </figure>
  );
}