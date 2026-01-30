"use client"; // Next.js 13+ required

import { PDFViewer } from "@react-pdf/renderer";
import type { PDFViewerProps } from "@react-pdf/renderer";

export default function PDFViewerWrapper(
  props: PDFViewerProps & { children: React.ReactNode }
) {
  const PDFViewerFixed = PDFViewer as unknown as React.ComponentType<any>;

  return (
    <PDFViewerFixed {...props} style={{ width: "100%", height: "90vh" }}>
      {props.children}
    </PDFViewerFixed>
  );
}
