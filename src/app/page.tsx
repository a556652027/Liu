import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { Expertise } from "@/components/home/Expertise";
import { BlueprintSection } from "@/components/home/BlueprintSection";
import { SelectedProjects } from "@/components/home/SelectedProjects";
import { ProcessSection } from "@/components/home/ProcessSection";
import { Workshop } from "@/components/home/Workshop";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <Expertise />
      <BlueprintSection />
      <SelectedProjects />
      <ProcessSection />
      <Workshop />
      <ContactSection />
    </>
  );
}
