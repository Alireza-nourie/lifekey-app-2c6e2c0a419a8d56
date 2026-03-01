import BreadcrumbsBar from "../components/BreadcrumbsBar";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Badge, Button, Input, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tooltip } from "@heroui/react";
import React, { useState } from "react";

export default function ApiKeys() {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [rows] = useState([
      { id: 'a1', name: 'Deploy Token', scope: 'read:deploy', lastUsed: '3h ago', status: 'active' },
      { id: 'a2', name: 'CI Runner', scope: 'write:artifacts', lastUsed: '1d ago', status: 'active' },
      { id: 'a3', name: 'Legacy Client', scope: 'full-access', lastUsed: '12d ago', status: 'revoked' },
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
      aria-label="Search API keys"
      placeholder="Search API keys..."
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
      {['All','Active','Revoked'].map((s) => (
      <SelectItem key={s}>{s}</SelectItem>
      ))}
      </Select>
      </div>
      </div>
      </section>
  <section>
      <Table aria-label="API keys table" className="bg-[var(--color-surface)] rounded-2xl" removeWrapper>
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">SCOPE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">LAST USED</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((r) => (
      <TableRow key={r.id} className="hover:bg-[var(--color-background)]/40 transition-colors">
      <TableCell className="text-[var(--color-text)] font-medium">{r.name}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.scope}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.lastUsed}</TableCell>
      <TableCell className="text-[var(--color-text)]">
      <Badge color={r.status === 'active' ? 'success' : 'danger'} content={r.status}>
      <span className="text-[var(--color-text)] text-xs">&nbsp;</span>
      </Badge>
      </TableCell>
      <TableCell className="text-[var(--color-text)]">
      <div className="flex gap-2">
      <Tooltip content={<span className="text-[var(--color-text)] text-xs">Revoke key</span>}>
      <Button size="sm" color="danger" className="rounded-xl text-[var(--color-text)]">Revoke</Button>
      </Tooltip>
      </div>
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
