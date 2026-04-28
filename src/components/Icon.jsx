const paths = {
  menu: (
    <>
      <circle cx="5" cy="6" r="1.2" />
      <circle cx="5" cy="12" r="1.2" />
      <circle cx="5" cy="18" r="1.2" />
      <path d="M9 6h11M9 12h11M9 18h11" strokeWidth="1.6" />
    </>
  ),
  pie: (
    <>
      <path d="M12 3v9h9" strokeWidth="1.6" />
      <path d="M21 12a9 9 0 1 1-9-9" strokeWidth="1.6" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" strokeWidth="1.6" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="m4 18 5-5 4 4 3-3 4 4" strokeWidth="1.6" />
    </>
  ),
  grid: (
    <>
      <path
        d="M12 2 3 7l9 5 9-5-9-5ZM3 12l9 5 9-5M3 17l9 5 9-5"
        strokeWidth="1.6"
      />
    </>
  ),
  clipboard: (
    <>
      <rect x="6" y="4" width="12" height="17" rx="2" strokeWidth="1.6" />
      <path d="M9 4h6v3H9z" strokeWidth="1.6" />
      <path d="M9 11h6M9 14h6M9 17h4" strokeWidth="1.6" />
    </>
  ),
  puzzle: (
    <>
      <path
        d="M10 3h4v3a2 2 0 1 0 0 4v3h-3a2 2 0 1 1-4 0H4v-4h3a2 2 0 1 0 0-4H4V3h6Z"
        strokeWidth="1.6"
      />
    </>
  ),
  pin: (
    <>
      <path d="M12 17v5" strokeWidth="1.6" />
      <path d="M9 3h6l-1 6 3 3H7l3-3-1-6Z" strokeWidth="1.6" />
    </>
  ),
  tools: (
    <>
      <path
        d="m14 6 4-4 3 3-4 4-3-3ZM3 21l7-7M14 6l-9 9 4 4 9-9"
        strokeWidth="1.6"
      />
    </>
  ),
  bars: (
    <>
      <path d="M4 20V10M10 20V4M16 20v-8M22 20v-5" strokeWidth="1.6" />
    </>
  ),
  alarm: (
    <>
      <circle cx="12" cy="13" r="8" strokeWidth="1.6" />
      <path d="M12 9v4l2 2M5 4 2 7M19 4l3 3" strokeWidth="1.6" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6" strokeWidth="1.6" />
      <path d="m20 20-3.5-3.5" strokeWidth="1.6" />
    </>
  ),
  pulse: (
    <>
      <path d="M3 12h4l2-6 4 12 2-6h6" strokeWidth="1.6" />
    </>
  ),
  chevronDown: (
    <>
      <path d="m6 9 6 6 6-6" strokeWidth="1.6" />
    </>
  ),
  chat: (
    <>
      <path
        d="M21 12a8 8 0 0 1-11.5 7.2L4 21l1.8-5.5A8 8 0 1 1 21 12Z"
        strokeWidth="1.6"
      />
    </>
  ),
  star: (
    <>
      <path
        d="m12 3 2.6 5.6 6 .7-4.4 4.2 1.2 6L12 16.8 6.6 19.5l1.2-6L3.4 9.3l6-.7L12 3Z"
        strokeWidth="1.6"
      />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" strokeWidth="1.6" />
      <path d="M4 21a8 8 0 0 1 16 0" strokeWidth="1.6" />
    </>
  ),
  bug: (
    <>
      <path
        d="M9 5a3 3 0 1 1 6 0M5 10h14M6 10v6a6 6 0 0 0 12 0v-6M3 13h3M18 13h3M5 7l2 2M19 7l-2 2M5 19l2-2M19 19l-2-2"
        strokeWidth="1.6"
      />
    </>
  ),
  refresh: (
    <>
      <path
        d="M3 12a9 9 0 0 1 15-6.7L21 8M21 4v4h-4M21 12a9 9 0 0 1-15 6.7L3 16M3 20v-4h4"
        strokeWidth="1.6"
      />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12M18 6 6 18" strokeWidth="1.8" />
    </>
  ),
  edit: (
    <>
      <path
        d="M4 20h4l10-10-4-4L4 16v4ZM14 6l4 4"
        strokeWidth="1.6"
      />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" strokeWidth="1.6" />
      <path
        d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"
        strokeWidth="1.4"
      />
    </>
  ),
  truck: (
    <>
      <path
        d="M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
        strokeWidth="1.6"
      />
    </>
  ),
  send: (
    <>
      <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" strokeWidth="1.6" />
    </>
  ),
  trophy: (
    <>
      <path
        d="M8 4h8v4a4 4 0 0 1-8 0V4ZM4 5h4v3a4 4 0 0 1-4-4V5ZM16 5h4v-1a4 4 0 0 1-4 4V5ZM10 13h4v3h-4zM7 20h10"
        strokeWidth="1.6"
      />
    </>
  ),
};

export default function Icon({ name, className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[name] || null}
    </svg>
  );
}
