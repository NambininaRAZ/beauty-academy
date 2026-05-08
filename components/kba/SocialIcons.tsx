import { type SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function InstagramIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Z" />
      <path
        d="M12 7.6a4.4 4.4 0 1 0 0 8.8a4.4 4.4 0 0 0 0-8.8Zm0 7.1a2.7 2.7 0 1 1 0-5.4a2.7 2.7 0 0 1 0 5.4Z"
        fill="#fff"
      />
      <path d="M17.5 6.6a1.1 1.1 0 1 0 0 2.2a1.1 1.1 0 0 0 0-2.2Z" fill="#fff" />
    </svg>
  );
}

export function YouTubeIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden="true"
      {...props}
    >
      <path d="M21.6 8.3a3.5 3.5 0 0 0-2.5-2.5C17.3 5.3 12 5.3 12 5.3s-5.3 0-7.1.5a3.5 3.5 0 0 0-2.5 2.5c-.3 1.5-.4 2.8-.4 3.7 0 .9.1 2.2.4 3.7a3.5 3.5 0 0 0 2.5 2.5c1.8.5 7.1.5 7.1.5s5.3 0 7.1-.5a3.5 3.5 0 0 0 2.5-2.5c.3-1.5.4-2.8.4-3.7 0-.9-.1-2.2-.4-3.7ZM10 9.3 16 12l-6 2.7V9.3Z" />
    </svg>
  );
}

export function TikTokIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M14.2 3h2.7c.5 3.1 2.3 4.6 4.3 5.1v2.7c-1.7-.1-3.3-.7-4.6-1.7v6.4c0 3.7-3 6.5-6.6 6.5-3.4 0-6.2-2.6-6.6-6-.4-3.8 2.6-7 6.3-7.1.5 0 1 0 1.5.2v2.9c-.4-.2-.9-.3-1.4-.3-1.9 0-3.5 1.4-3.7 3.3-.2 2.2 1.5 4.1 3.7 4.1 2 0 3.6-1.6 3.6-3.6V3Z" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M13.6 22v-8.1h2.7l.4-3h-3.1V9c0-.9.3-1.5 1.6-1.5h1.7V4.8c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.6v1.6H7.2v3h2.7V22h3.7Z" />
    </svg>
  );
}
