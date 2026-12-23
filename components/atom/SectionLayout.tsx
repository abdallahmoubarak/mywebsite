import { cn } from "@/lib/utils";

export default function SectionLayout({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <section className={cn("mx-auto max-w-7xl px-4 py-10 lg:px-12 lg:py-16", className)}>{children}</section>;
}
