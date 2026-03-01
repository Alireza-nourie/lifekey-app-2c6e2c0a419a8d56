
        import React, { useState } from "react";
import { Pagination } from "@heroui/react";
        export default function PaginationControl({ total = 1, initialPage = 1, onChange }) {
  const [page, setPage] = useState(initialPage);
        return (
            <div className="w-full flex items-center justify-center py-2">
    <Pagination
    total={total}
    page={page}
    onChange={(p) => { setPage(p); onChange?.(p); }}
    classNames={{ item: 'text-[var(--color-text)]', cursor: 'bg-[var(--color-primary)] text-[var(--color-text)]', wrapper: 'rounded-xl' }}
    />
    </div>
        );
        }
