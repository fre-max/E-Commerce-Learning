"use client";
import type { SVGProps } from "@react-pdf/renderer";
import { Svg } from "@react-pdf/renderer";
import React from "react";

export default function PDF_Svg(
  props: SVGProps & { children?: React.ReactNode }
) {
  const Viewer = Svg as unknown as React.ComponentType<any>;
  return <Viewer {...props}>{props.children}</Viewer>;
}
