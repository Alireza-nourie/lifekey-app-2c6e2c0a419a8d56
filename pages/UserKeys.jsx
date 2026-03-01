import BreadcrumbsBar from "../components/BreadcrumbsBar";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Badge, Input, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useState } from "react";

export default function UserKeys() {
    const [search, setSearch] = useState("");
    const [user, setUser] = useState("All");
    const [rows] = useState([
      { id: 'u1', user: 'Alice', count: 5, last: '1h ago', status: 'active' },
      { id: 'u2', user: 'Bob', count: 3, last: '3d ago', status: 'inactive' },
    ]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section>
      <BreadcrumbsBar />
      </section>
  <section>
      <div className="flex flex-col md:flex-row items-stretch md:items-end gap-3">
      <div className="flex-1">
      <Input
      aria-label="Search user keys"
      placeholder="Search user keys..."
      value={search}
      onValueChange={setSearch}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      classNames={{ base:'w-full', inputWrapper:'input-focus-primary bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }}
      />
      </div>
      <div className="w-full md:w-60">
      <Select
      aria-label="User filter"
      label="User"
      selectedKeys={user ? [user] : []}
      onSelectionChange={(keys) => setUser(Array.from(keys)[0] || '')}
      classNames={{ trigger:'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl h-12', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label:'text-[var(--color-text)]' }}
      >
      {['All','Alice','Bob','Charlie'].map((u) => (
      <SelectItem key={u}>{u}</SelectItem>
      ))}
      </Select>
      </div>
      </div>
      </section>
  <section>
      <Table aria-label="User keys" className="bg-[var(--color-surface)] rounded-2xl" removeWrapper>
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">USER</TableColumn>
      <TableColumn className="text-[var(--color-text)]">KEYS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">LAST ACTIVITY</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((r) => (
      <TableRow key={r.id} className="hover:bg-[var(--color-background)]/40 transition-colors">
      <TableCell className="text-[var(--color-text)] font-medium">{r.user}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.count}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.last}</TableCell>
      <TableCell className="text-[var(--color-text)]">
      <Badge color={r.status === 'active' ? 'success' : 'warning'} content={r.status}>
      <span className="text-[var(--color-text)] text-xs">&nbsp;</span>
      </Badge>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </section>
      </div>
    </div>
  );
}
