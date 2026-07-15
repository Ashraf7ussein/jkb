import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement>;

export default function ArrowUpRightIcon({ className, ...props }: IconProps) {
    return (
        <svg
            width="7"
            height="7"
            viewBox="0 0 7 7"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            {...props}
        >
            <path
                d="M5.01037 4.9934V1.05184L5.64939 1.09142L0.735155 6.01131L0 5.27615L4.91423 0.361923L4.96513 1.00094H1.0066V0L6 0.0113101V4.9934H5.01037Z"
                fill="currentColor"
            />
        </svg>
    );
}