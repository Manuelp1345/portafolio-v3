import { HeroChamber } from "@/components/HeroChamber";
import { CapabilitiesChamber } from "@/components/CapabilitiesChamber";
import { WorksChamber } from "@/components/WorksChamber";
import { ExperienceChamber } from "@/components/ExperienceChamber";
import { ContactChamber } from "@/components/ContactChamber";

export default function Home() {
  return (
    <>
      <HeroChamber />
      <CapabilitiesChamber />
      <WorksChamber />
      <ExperienceChamber />
      <ContactChamber />
    </>
  );
}
