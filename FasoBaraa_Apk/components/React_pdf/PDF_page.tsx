"use client";
import type { PageProps } from "@react-pdf/renderer";
import { Page } from "@react-pdf/renderer";
import React from "react";

export default function PDF_Page(
  props: PageProps & { children: React.ReactNode }
) {
  const Pager = Page as unknown as React.ComponentType<any>;
  return <Pager {...props}>{props.children}</Pager>;
}
