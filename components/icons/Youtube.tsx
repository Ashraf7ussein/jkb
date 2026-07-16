import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement>;

export default function Youtube({
  className,
  ...props
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M24 12.0035C24 5.37417 18.6274 0 12 0C5.37259 0 0 5.37417 0 12.0035C0 18.6329 5.37259 24.0071 12 24.0071C18.6274 24.0071 24 18.6329 24 12.0035Z"
        fill="#1F3A6D"
      />
    </svg>
  );
}