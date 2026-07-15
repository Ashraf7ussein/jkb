import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement>;

export default function MenuIcon({ className, ...props }: IconProps) {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            {...props}
        >
            <path
                d="M3.07471 7V5H21.1131V7H3.07471ZM3.07471 19V17H21.1131V19H3.07471ZM3.07471 13V11H21.1131V13H3.07471Z"
                fill="currentColor"
            />
        </svg>
    );
}