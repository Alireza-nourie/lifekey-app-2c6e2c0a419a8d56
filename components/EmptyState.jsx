
        import React from "react";
import { Card, CardBody, Button } from "@heroui/react";
        export default function EmptyState({ title = 'Nothing here yet', description = 'Get started by creating your first item.', actionLabel, onAction }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-8 flex flex-col items-center justify-center text-center gap-3">
    <h3 className="text-[var(--color-text)] font-semibold text-lg">{title}</h3>
    <p className="text-[var(--color-text)]/80 text-sm max-w-md">{description}</p>
    {actionLabel && (
    <Button className="mt-2 rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={onAction}>{actionLabel}</Button>
    )}
    </CardBody>
    </Card>
        );
        }
