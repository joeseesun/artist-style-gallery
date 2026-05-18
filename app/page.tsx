import { StyleGallery } from "@/components/StyleGallery";
import { artists, promptTemplate } from "@/data/artists";

export default function Home() {
  return <StyleGallery artists={artists} promptTemplate={promptTemplate} />;
}
