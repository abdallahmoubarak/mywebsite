export default function SectionTitle({
  children,
  text,
  icon,
}: {
  children: React.ReactNode;
  text?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="pb-6 lg:pb-8">
      <h2 className="flex items-center gap-3 text-2xl font-bold lg:gap-4 lg:text-4xl">
        {icon && <span aria-hidden className="flex-none text-[0.85em]">{icon}</span>}
        {children}
      </h2>
      {text && <p className="pt-2 text-gray-600 dark:text-gray-400 lg:text-lg">{text}</p>}
    </div>
  );
}
