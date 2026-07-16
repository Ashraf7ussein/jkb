import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement>;

export default function X({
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
        d="M23.9983 12.0035C23.9983 18.0659 19.5059 23.0777 13.6698 23.891C13.1242 23.9667 12.5659 24.0062 11.9992 24.0062C11.345 24.0062 10.7026 23.9541 10.0771 23.8532C4.36379 22.9331 0 17.9775 0 12.0035C0 5.37434 5.37276 0 12 0C18.6272 0 24 5.37434 24 12.0035H23.9983Z"
        fill="#1F3A6D"
      />
      <path
        d="M4.86663 5.29468L10.4008 12.696L4.83215 18.7137H6.0858L10.9616 13.4453L14.9008 18.7137H19.1662L13.3209 10.8961L18.5045 5.29468H17.2509L12.761 10.1467L9.13289 5.29468H4.86746H4.86663ZM6.70967 6.21815H8.66876L17.3215 17.7902H15.3624L6.70967 6.21815Z"
        fill="white"
      />
    </svg>
  );
}