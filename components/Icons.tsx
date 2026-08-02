/** Treatment + info icons. Stroke colour is inherited from CSS. */
export const icons = {
  brows: <path d="M3 15c3-6 6-8 9-8s6 2 9 8" />,
  lashes: <path d="M4 8c4 6 6 6 8 0M4 8c2-2 4-3 8-3s6 1 8 3M12 8v9" />,
  combo: <path d="M12 3l2.4 5.6L20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4z" />,
  manicure: <path d="M8 3v4M12 2v5M16 3v4M8 7h8l1 8a5 5 0 0 1-10 0z" />,
  pedicure: <path d="M12 3c-4 3-6 7-6 10a6 6 0 0 0 12 0c0-3-2-7-6-10z" />,
  waxing: <path d="M4 12h16M8 6l-4 6 4 6M16 6l4 6-4 6" />,
} as const;

export type IconName = keyof typeof icons;

export const PinIcon = (
  <>
    <path d="M12 21s-7-6.5-7-11a7 7 0 0 1 14 0c0 4.5-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </>
);

export const PhoneIcon = <path d="M4 5c0 8 7 15 15 15l2-4-5-2-2 2c-3-1.5-5.5-4-7-7l2-2-2-5z" />;

export const ClockIcon = (
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 3" />
  </>
);

export const Arrow = () => <span className="ar">→</span>;
