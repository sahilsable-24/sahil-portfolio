import { hero } from "@/data/site";
import LineOrb from "./sculpture/LineOrb";

export default function HeroSculpture() {
  return (
    <figure className="min-w-0 text-center">
      <LineOrb label={hero.sculpture.label} />
      <figcaption className="text-sm text-secondary">{hero.sculpture.caption}</figcaption>
    </figure>
  );
}