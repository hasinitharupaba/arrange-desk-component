import { DeskCanvas } from "@/components/arrange-desk/desk-canvas";
import { deskItems } from "@/lib/desk-items";

export default function Page() {
  return <DeskCanvas title="Arrange my desk" items={deskItems} />;
}
