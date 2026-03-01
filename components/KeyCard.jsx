
        import React from "react";
import { Card, CardHeader, CardBody, Button, Chip, Badge } from "@heroui/react";
import RiskBadge from "./RiskBadge";
import TagChips from "./TagChips";
        export default function KeyCard({ id, name, type, category, status = 'active', risk = 'low', tags = [], onClick }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-[var(--color-primary)]/20 transition-shadow">
    <CardHeader className="flex items-center justify-between p-4">
    <div className="flex items-center gap-2">
    <Badge content={type || 'Key'} color="primary">
    <div className="w-8 h-8 rounded-xl bg-[var(--color-primary)]/20 flex items-center justify-center">
    <span className="text-[var(--color-primary)] text-xs font-semibold">{(name || 'K').slice(0,1)}</span>
    </div>
    </Badge>
    <div className="flex flex-col">
    <span className="text-[var(--color-text)] font-semibold text-sm">{name}</span>
    <span className="text-[var(--color-text)]/70 text-xs">{id}</span>
    </div>
    </div>
    <RiskBadge risk={risk} description={`Risk: ${risk}`} />
    </CardHeader>
    <CardBody className="p-4 flex flex-col gap-3">
    <div className="flex items-center gap-2">
    <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">{category}</Chip>
    {status && (
    <Chip size="sm" color={status === 'active' ? 'success' : 'default'} variant="flat" className="rounded-xl">{status}</Chip>
    )}
    </div>
    {tags && tags.length > 0 && (
    <TagChips tags={tags} />
    )}
    <div className="flex justify-end">
    <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={onClick}>View</Button>
    </div>
    </CardBody>
    </Card>
        );
        }
