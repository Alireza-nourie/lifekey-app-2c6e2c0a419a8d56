import BreadcrumbsBar from "../components/BreadcrumbsBar";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Badge, Button, Input, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useState } from "react";

export default function RecoveryKeys() {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [rows] = useState([
      { id: 'r1', name: 'Seed A', lastTest: '2 days ago', status: 'active' },
      { id: 'r2', name: 'Seed B', lastTest: '10 days ago', status: 'paused' },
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
      aria-label="Search recovery keys"
      placeholder="Search recovery keys..."
      value={search}
      onValueChange={setSearch}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      classNames={{ base:'w-full', inputWrapper:'input-focus-primary bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }}
      />
      </div>
      <div className="w-full md:w-60">
      <Select
      aria-label="Status filter"
      label="Status"
      selectedKeys={status ? [status] : []}
      onSelectionChange={(keys) => setStatus(Array.from(keys)[0] || '')}
      classNames={{ trigger:'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl h-12', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label:'text-[var(--color-text)]' }}
      >
      {['All','Active','Paused'].map((s) => (
      <SelectItem key={s}>{s}</SelectItem>
      ))}
      </Select>
      </div>
      </div>
      </section>
  <section>
      <Table aria-label="Recovery keys" className="bg-[var(--color-surface)] rounded-2xl" removeWrapper>
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">LAST TEST</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((r) => (
      <TableRow key={r.id} className="hover:bg-[var(--color-background)]/40 transition-colors">
      <TableCell className="text-[var(--color-text)] font-medium">{r.name}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.lastTest}</TableCell>
      <TableCell className="text-[var(--color-text)]">
      <Badge color={r.status === 'active' ? 'success' : 'warning'} content={r.status}>
      <span className="text-[var(--color-text)] text-xs">&nbsp;</span>
      </Badge>
      </TableCell>
      <TableCell className="text-[var(--color-text)]">
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Verify</Button>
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
