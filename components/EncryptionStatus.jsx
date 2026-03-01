
        import React from "react";
import { Card, CardBody, Chip, Progress, Tooltip } from "@heroui/react";
        export default function EncryptionStatus({ layers = [] }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-4 flex flex-col gap-3">
    <div className="flex items-center justify-between">
    <span className="text-[var(--color-text)] font-semibold text-sm">Encryption Layers</span>
    <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-accent)]/20 text-[var(--color-accent)]">{layers?.length || 0} layers</Chip>
    </div>
    <div className="flex flex-col gap-2">
    {layers?.map((layer, idx) => (
    <div key={idx} className="flex items-center gap-3">
    <Tooltip content={<span className="text-[var(--color-text)] text-xs">{layer.description || 'Encryption layer'}</span>}>
    <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{layer.name}</Chip>
    </Tooltip>
    <Progress aria-label={`${layer.name} strength`} value={layer.strength || 0} className="flex-1" classNames={{ indicator: 'bg-[var(--color-primary)]', track: 'bg-[var(--color-border)]' }} />
    </div>
    ))}
    </div>
    </CardBody>
    </Card>
        );
        }
