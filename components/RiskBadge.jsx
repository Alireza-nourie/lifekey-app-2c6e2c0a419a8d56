
        import React from "react";
import { Badge, Tooltip } from "@heroui/react";

const colorFromRisk = (risk) => {
  const r = String(risk).toLowerCase();
  if (r === 'low') return 'success';
  if (r === 'medium') return 'warning';
  if (r === 'high') return 'danger';
  return 'default';
};
        export default function RiskBadge({ risk = 'low', description = 'Risk level', label = (risk || '').toString(), color = colorFromRisk(risk) }) {
        return (
            <Tooltip content={<span className="text-[var(--color-text)] text-xs">{description}</span>}>
    <Badge color={color} content={label} variant="flat" className="text-[var(--color-text)]">
    <span className="sr-only text-[var(--color-text)]">{label}</span>
    </Badge>
    </Tooltip>
        );
        }
