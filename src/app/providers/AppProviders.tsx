import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

type AppProvidersProps = {
  children: ReactNode;
};

const AppProviders = ({ children }: AppProvidersProps) => {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
};

export default AppProviders;
