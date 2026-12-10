"use client";

import * as React from "react";
import { MotionConfig } from "framer-motion";
import { Provider } from "react-redux";
import { store } from "@/config/store";

export interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <Provider store={store}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </Provider>
  );
}
