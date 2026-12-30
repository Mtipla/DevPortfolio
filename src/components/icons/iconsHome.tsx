
type IconProps = { className?: string }

export function ExcelIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 6V3h14v18H8v-3M15 3v18M15 9h7m-7 6h7" />
      <rect x="1" y="6" width="12" height="12" rx="1" />
      <path d="m4.5 8.5 5 7m0-7-5 7" />
    </svg>
  )
}

export function JavaIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <path d="M13 1c1 4-9 4-3 10m6-6c-7 3-1 5-3 7M5 13q6 2 12 0l-1.5 5q-4.5 2-9 0ZM17 13c5-2 5 3-1 4M4 19c-8 4 14 4 16 1" />
    </svg>
  )
}

export function JavaScriptIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="1" />
      <path d="M10 10v7c0 3-4 3-4.5.5M19 12c-1-3-6-2-5 1s6 1.5 5 5c-.7 2-5 2-6-1" />
    </svg>
  )
}

export function NodeJsIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 21.5 12 23l9.5-5.5v-11L12 1 2.5 6.5v11L6 19.4q3 1.5 3-2V8M18 10.5c0-3.5-6.5-3.5-6.5-.5s7 1 7 4.2c0 3-7.5 3-7.5-.4" />
    </svg>
  )
}

export function NestJsIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M15 1c4 0 5 3 3 5 8 5 5 16-5 17 3-2 4-4 4-6-2 4-7 6-12 3 5 0 8-3 8-7-1 3-4 4-7 3l-2 1-3-4 4-4 1-3 4-1 2-3 1 3 3 1q2-2-1-5Z" fillRule="evenodd" />
    </svg>
  )
}

export function DjangoIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M10 1h4v17q-3 .7-5 .7C5 18.7 2 17 2 13s3-6.5 8-6ZM10 10q-4-.4-4 3t4 2.4ZM17 1h4v4h-4ZM17 7h4v8q0 6-5 8l-3-2q4-1.5 4-6Z" />
    </svg>
  )
}

export function DockerIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M1 9h3v3H1zm4 0h3v3H5zm4 0h3v3H9zm4 0h3v3h-3zM5 5h3v3H5zm4 0h3v3H9zm0-4h3v3H9zM0 13h15q2 0 3-1c-1-1-1-3 0-5q2.5 1.5 3 4 1.5-.4 3 .3-1 3-5 3C16 24 1 25 0 13Z" />
    </svg>
  )
}

export function PostmanIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10.8" />
      <circle cx="17" cy="7" r="2" />
      <path d="M15 7Q11 8 7 14l3 3q6-5 7-8M5 19 15.5 8.5M7 14l-2 5 5-2" />
    </svg>
  )
}

export function ArrowUpRightIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function DownloadIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path
        d="M12 3v11m0 0 4-4m-4 4-4-4M5 15v4h14v-4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function GithubIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path
        d="M15 22v-4.2c.04-1.04-.36-2.04-1.1-2.75 3.6-.4 7.38-1.77 7.38-8A6.24 6.24 0 0 0 19.62 2.7 5.8 5.8 0 0 0 19.46.5S18.16.08 15 2.16a15.4 15.4 0 0 0-8 0C3.84.08 2.54.5 2.54.5a5.8 5.8 0 0 0-.16 2.2A6.24 6.24 0 0 0 .72 7.05c0 6.22 3.78 7.59 7.38 8A3.49 3.49 0 0 0 7 17.75V22M7 19c-3 .92-3-1.5-4.2-2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function LinkedinIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path
        d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V9h4v2a4.5 4.5 0 0 1 2-3ZM2 9h4v12H2z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export function MailIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ReactIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <ellipse cx="12" cy="12" rx="10" ry="4.3" />
      <ellipse cx="12" cy="12" rx="10" ry="4.3" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.3" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function CodeIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-10-4 12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function TailwindIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M3 8h9c2 0 2-3 0-3m-9 7h15c3 0 3-4 0-4m-15 8h11c3 0 3 4 0 4" strokeLinecap="round" />
    </svg>
  )
}

export function DatabaseIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <ellipse cx="12" cy="5" rx="6" ry="3" />
      <path d="M6 5v7c0 1.66 2.69 3 6 3s6-1.34 6-3V5M6 12v7c0 1.66 2.69 3 6 3s6-1.34 6-3v-7" />
    </svg>
  )
}

export function ChartIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      aria-hidden="true"
    >
      <rect x="4" y="12" width="4" height="8" rx="1" />
      <rect x="10" y="4" width="4" height="16" rx="1" />
      <rect x="16" y="8" width="4" height="12" rx="1" />
    </svg>
  )

}
