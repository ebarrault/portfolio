import { useCallback, type ReactNode } from "react";

type NavLinkProps = {
  to: string;
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
};

export function NavLink({ to, children, className, onNavigate }: NavLinkProps) {
  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      const id = to.startsWith("#") ? to.slice(1) : to;
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      onNavigate?.();
    },
    [to, onNavigate]
  );

  return (
    <a href={to} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
