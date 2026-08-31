import { SiteHeader } from "./components/organisms/SiteHeader";
import { Hero } from "./components/organisms/Hero";
import { Positioning } from "./components/organisms/Positioning";
import { Practices } from "./components/organisms/Practices";
import { SelectedWork } from "./components/organisms/SelectedWork";
import { CaseStudy } from "./components/organisms/CaseStudy";
import { BrandsCreators } from "./components/organisms/BrandsCreators";
import { Results } from "./components/organisms/Results";
import { Testimonial } from "./components/organisms/Testimonial";
import { SiteFooter } from "./components/organisms/SiteFooter";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main>
        <Hero />
        <Positioning />
        <Practices />
        <SelectedWork />
        <CaseStudy />
        <BrandsCreators />
        <Results />
        <Testimonial />
      </main>
      <SiteFooter />
    </div>
  );
}
