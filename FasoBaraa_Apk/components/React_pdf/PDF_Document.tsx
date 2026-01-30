"use client";
import type { DocumentProps } from "@react-pdf/renderer";
import { Document } from "@react-pdf/renderer";
import React from "react";

export default function PDF_Doc(
  props: DocumentProps & { children: React.ReactNode }
) {
  const Doc = Document as unknown as React.ComponentType<any>;
  return <Doc {...props}>{props.children}</Doc>;
}
