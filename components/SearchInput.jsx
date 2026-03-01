
        import React, { useState } from "react";
import { Input, Button } from "@heroui/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
        export default function SearchInput({ placeholder = 'Search...', onSubmit }) {
  const [value, setValue] = useState("");
        return (
            <div className="flex w-full max-w-xl items-center gap-2">
    <Input
    aria-label="Search"
    labelPlacement="outside"
    placeholder={placeholder}
    value={value}
    onValueChange={setValue}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    classNames={{
    base: 'w-full',
    inputWrapper: 'input-focus-primary bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl',
    input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70',
    label: 'text-[var(--color-text)]'
    }}
    />
    <Button onPress={() => onSubmit?.(value)} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] px-4">Search</Button>
    </div>
        );
        }
