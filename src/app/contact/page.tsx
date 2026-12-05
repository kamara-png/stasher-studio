import LiquidHeading from "@/components/home/LiquidHeading";
import layout from "@/styles/page.module.css";

export default function Contact() {
  return (
    <div className={layout.page}>
      <LiquidHeading as="h1" text="Wanna talk?" />
    </div>
  );
}
