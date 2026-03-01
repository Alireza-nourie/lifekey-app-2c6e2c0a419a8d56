
        import React from "react";
import { Breadcrumbs, BreadcrumbItem } from "@heroui/react";
import { Link, useLocation } from "react-router-dom";
        export default function BreadcrumbsBar({ c }) {
  const location = useLocation();
  const parts = location.pathname.split('/').filter(Boolean);
  const crumbs = React.useMemo(() => {
  const acc = [{ label: 'Home', href: '/' }];
  let path = '';
  parts.forEach((p) => {
  path += `/${p}`;
  const label = p.charAt(0).toUpperCase() + p.slice(1);
  acc.push({ label, href: path });
  });
  return acc;
  }, [parts]);
        return (
            <div className="w-full overflow-x-auto">
    <Breadcrumbs className="text-[var(--color-text)]" itemClasses={{ separator: 'text-[var(--color-text)]/50' }}>
    {crumbs.map((c, idx) => (
    <BreadcrumbItem key={c.href} className="text-[var(--color-text)]">
    {idx < crumbs.length - 1 ? (
    <Link to={c.href} className="text-[var(--color-text)] hover:text-[var(--color-primary-light)] transition-colors">{c.label}</Link>
    ) : (
    <span className="text-[var(--color-text)]">{c.label}</span>
    )}
    </BreadcrumbItem>
    ))}
    </Breadcrumbs>
    </div>
        );
        }
