
interface SectionProps {
  children: React.ReactNode;
  className?: string;
}

export default function Section({ children, className = "" }: SectionProps) {
  return (
    <section className={`mx-auto max-w-7xl px-6 md:px-10 ${className}`}>
      {children}
    </section>
  );
}