export interface ButtonProps {
  title: string;
  href: string;
  /** Filled: the main action. Otherwise outlined. */
  primary?: boolean;
  icon?: React.ReactNode;
  className?: string;
}
