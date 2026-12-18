import { CapabilitiesFacility } from "@/components/CapabilitiesFacility";
import { CapabilitiesHero } from "@/components/CapabilitiesHero";
import { CapabilitiesNumbers } from "@/components/CapabilitiesNumbers";
import { CapabilitiesProcesses } from "@/components/CapabilitiesProcesses";

export default function CapabilitiesPage() {
  return (
    <>
      <CapabilitiesHero />
      <CapabilitiesProcesses />
      <CapabilitiesFacility />
      <CapabilitiesNumbers />
    </>
  );
}
