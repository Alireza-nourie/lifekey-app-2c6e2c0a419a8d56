
        import React from "react";
import { Chip, Tooltip } from "@heroui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
        export default function TagChips({ tags = [], onRemove }) {
        return (
            <div className="flex flex-wrap gap-2">
    {tags.map((tag) => (
    <Tooltip key={tag} content={<span className="text-[var(--color-text)] text-xs">Tag: {tag}</span>}>
    <Chip
    variant="flat"
    className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]"
    endContent={onRemove ? (
    <button aria-label={`Remove ${tag}`} onClick={() => onRemove(tag)} className="ml-1 text-[var(--color-primary)] hover:text-[var(--color-primary-light)] transition-colors">
    <XMarkIcon className="w-3 h-3" />
    </button>
    ) : null}
    >
    <span className="text-[var(--color-primary)] text-xs">{tag}</span>
    </Chip>
    </Tooltip>
    ))}
    </div>
        );
        }
