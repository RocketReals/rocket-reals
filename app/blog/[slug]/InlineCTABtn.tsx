"use client";

import { useRef } from "react";
import CTABtn from "@/components/custom/CTABtn";

export default function InlineCTABtn() {
  const buttonsRef = useRef<HTMLDivElement | null>(null);
  return <CTABtn buttonsRef={buttonsRef} />;
}
