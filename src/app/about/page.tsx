import LiquidHeading from "@/components/home/LiquidHeading";
import layout from "@/styles/page.module.css";

export default function About() {
  return (
    <div className={layout.page}>
      <LiquidHeading as="h1" text="About US." />
    </div>
  );
}
