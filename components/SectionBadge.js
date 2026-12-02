export default function SectionBadge({ children, dark = false }) {
  return (
    <span className={`section-badge ${dark ? 'section-badge-dark' : 'section-badge-light'}`}>
      {children}
    </span>
  );
}
