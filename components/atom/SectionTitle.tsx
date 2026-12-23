export default function SectionTitle({
  children,
  text,
}: {
  children: React.ReactNode;
  text?: string;
}) {
  return (
    <div className="pb-6 lg:pb-8">
      <h2 className="text-2xl font-bold lg:text-4xl">{children}</h2>
      {text && <p className="pt-2 text-gray-600 dark:text-gray-400 lg:text-lg">{text}</p>}
    </div>
  );
}
