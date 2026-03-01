import BreadcrumbsBar from "../components/BreadcrumbsBar";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Badge, Button, Input, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useState } from "react";

export default function BackupKeys() {
    const [search, setSearch] = useState("");
    const [locationKey, setLocationKey] = useState("All");
    const [rows] = useState([
      { id: 'b1', name: 'Recovery Seed A', location: 'Cloud', lastBackup: '1d ago', status: 'healthy' },
      { id: 'b2', name: 'Recovery Seed B', location: 'External', lastBackup: '7d ago', status: 'degraded' },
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
      aria-label="Search backup keys"
      placeholder="Search backup keys..."
      value={search}
      onValueChange={setSearch}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      classNames={{ base:'w-full', inputWrapper:'input-focus-primary bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }}
      />
      </div>
      <div className="w-full md:w-60">
      <Select
      aria-label="Location filter"
      label="Location"
      selectedKeys={locationKey ? [locationKey] : []}
      onSelectionChange={(keys) => setLocationKey(Array.from(keys)[0] || '')}
      classNames={{ trigger:'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl h-12', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label:'text-[var(--color-text)]' }}
      >
      {['All','Cloud','On-prem','External'].map((p) => (
      <SelectItem key={p}>{p}</SelectItem>
      ))}
      </Select>
      </div>
      </div>
      </section>
  <section>
      <Table aria-label="Backup keys" className="bg-[var(--color-surface)] rounded-2xl" removeWrapper>
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">LOCATION</TableColumn>
      <TableColumn className="text-[var(--color-text)]">LAST BACKUP</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((r) => (
      <TableRow key={r.id} className="hover:bg-[var(--color-background)]/40 transition-colors">
      <TableCell className="text-[var(--color-text)] font-medium">{r.name}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.location}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.lastBackup}</TableCell>
      <TableCell className="text-[var(--color-text)]">
      <Badge color={r.status === 'healthy' ? 'success' : 'warning'} content={r.status}>
      <span className="text-[var(--color-text)] text-xs">&nbsp;</span>
      </Badge>
      </TableCell>
      <TableCell className="text-[var(--color-text)]">
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Backup now</Button>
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
