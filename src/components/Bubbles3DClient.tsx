"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";
import type Bubbles3DType from "./Bubbles3D";

const Bubbles3D = dynamic(() => import("./Bubbles3D"), { ssr: false });

export default function Bubbles3DClient(props: ComponentProps<typeof Bubbles3DType>) {
  return <Bubbles3D {...props} />;
}
