import { AlertIcon, InfoIcon } from "./icons";

// Error / empty / not-found messages. Icon + text, so colour is never the only
// signal. "danger" is announced immediately, "neutral" politely.
const tones = {
  danger: {
    box: "border-danger bg-danger-subtle text-danger",
    role: "alert",
    Icon: AlertIcon,
  },
  neutral: {
    box: "border-line bg-surface text-ink",
    role: "status",
    Icon: InfoIcon,
  },
};

function Notice({ tone = "neutral", title, children, className = "" }) {
  const { box, role, Icon } = tones[tone];

  return (
    <div role={role} className={`flex gap-3 rounded-md border p-4 ${box} ${className}`}>
      <Icon className="mt-0.5 size-5 shrink-0" />
      <div>
        <p className="font-bold">{title}</p>
        {children && <p className="mt-1 text-ink-soft">{children}</p>}
      </div>
    </div>
  );
}

export default Notice;
