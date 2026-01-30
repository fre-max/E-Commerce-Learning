"use client";
import type { ViewProps } from "@react-pdf/renderer";
import { View } from "@react-pdf/renderer";
import React from "react";

export default function PDF_View(
  props: ViewProps & { children?: React.ReactNode }
) {
  const Viewer = View as unknown as React.ComponentType<any>;
  return <Viewer {...props}>{props.children}</Viewer>;
}
