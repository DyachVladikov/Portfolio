import { useId, type CSSProperties } from "react";
import cn from "classnames";
import "./Sparkle.scss";

type SparkleProps = {
  size?: number;
  className?: string;
  style?: CSSProperties;
};

const Sparkle = ({ size = 24, className, style }: SparkleProps) => {
  const gradientId = useId();

  return (
    <svg
      className={cn("sparkle", className)}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="12" y1="0" x2="12" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#cfcfd4" />
          <stop offset="1" stopColor="#8e8e96" />
        </linearGradient>
      </defs>
      <path
        d="M12 0 Q12 12 24 12 Q12 12 12 24 Q12 12 0 12 Q12 12 12 0 Z"
        fill={`url(#${gradientId})`}
      />
    </svg>
  );
};

export default Sparkle;
