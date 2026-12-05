import LiquidHeading from "@/components/home/LiquidHeading";
import layout from "@/styles/page.module.css";

export default function Work() {
  return (
    <div className={layout.page}>
      <LiquidHeading as="h1" text="Work." />
    </div>
  );
}
