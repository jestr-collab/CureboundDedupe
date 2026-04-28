export function ReasonPills({ reasons }: { reasons: string[] }) {
  if (reasons.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Match signals">
      {reasons.map((reason) => (
        <li key={reason}>
          <span className="inline-block rounded-full bg-tertiary-container px-3 py-1.5 text-left text-[0.6875rem] font-semibold leading-snug tracking-wide text-on-tertiary-container">
            {reason}
          </span>
        </li>
      ))}
    </ul>
  );
}
