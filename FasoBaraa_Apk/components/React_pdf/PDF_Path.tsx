"use client";
import type { PathProps } from "@react-pdf/renderer";
import { Path } from "@react-pdf/renderer";
import React from "react";

export default function PDF_Path(
  props: PathProps & { children?: React.ReactNode }
) {
  const Viewer = Path as unknown as React.ComponentType<any>;
  return <Viewer {...props}>{props.children}</Viewer>;
}
