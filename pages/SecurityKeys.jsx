import BreadcrumbsBar from "../components/BreadcrumbsBar";
import EncryptionStatus from "../components/EncryptionStatus";
import RiskBadge from "../components/RiskBadge";
import { AdjustmentsHorizontalIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Badge, Button, Card, CardBody, Chip, Input, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tooltip } from "@heroui/react";
import React, { useState } from "react";

export default function SecurityKeys() {
    const [search, setSearch] = useState("");
    const [risk, setRisk] = useState("All");
    const [rows] = useState([
      { id: 's1', name: 'Root Signing Key', risk: 'low', status: 'active' },
      { id: 's2', name: 'HSM Root', risk: 'medium', status: 'active' },
      { id: 's3', name: 'Legacy Bridge', risk: 'high', status: 'paused' },
    ]);
    const [layers] = useState([
      { name: 'AES-256', strength: 85, description: 'Symmetric cipher' },
      { name: 'RSA-4096', strength: 70, description: 'Asymmetric cipher' },
      { name: 'Argon2', strength: 60, description: 'Key derivation' },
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
      aria-label="Search security keys"
      placeholder="Search security keys..."
      value={search}
      onValueChange={setSearch}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      classNames={{ base:'w-full', inputWrapper:'input-focus-primary bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }}
      />
      </div>
      <div className="w-full md:w-60">
      <Select
      aria-label="Filter by risk"
      label="Risk"
      selectedKeys={risk ? [risk] : []}
      onSelectionChange={(keys) => setRisk(Array.from(keys)[0] || '')}
      classNames={{ trigger:'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl h-12', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label:'text-[var(--color-text)]' }}
      >
      {['All','Low','Medium','High'].map((r) => (
      <SelectItem key={r}>{r}</SelectItem>
      ))}
      </Select>
      </div>
      <div className="flex items-center gap-2">
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">
      <AdjustmentsHorizontalIcon className="w-4 h-4 text-[var(--color-text)] mr-1" />
      More Filters
      </Button>
      </div>
      </div>
      </section>
  <section>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 flex flex-wrap items-center gap-4">
      <span className="text-[var(--color-text)] font-semibold text-sm">Risk legend:</span>
      <Tooltip content={<span className="text-[var(--color-text)] text-xs">Low operational risk</span>}>
      <Chip size="sm" color="success" variant="flat" className="rounded-xl">Low</Chip>
      </Tooltip>
      <Tooltip content={<span className="text-[var(--color-text)] text-xs">Moderate attention recommended</span>}>
      <Chip size="sm" color="warning" variant="flat" className="rounded-xl">Medium</Chip>
      </Tooltip>
      <Tooltip content={<span className="text-[var(--color-text)] text-xs">Immediate action advised</span>}>
      <Chip size="sm" color="danger" variant="flat" className="rounded-xl">High</Chip>
      </Tooltip>
      <div className="ml-auto flex items-center gap-2">
      <Badge content={3} color="danger">
      <div className="w-6 h-6 rounded-full bg-[var(--color-background)]" />
      </Badge>
      <span className="text-[var(--color-text)] text-xs">Open alerts</span>
      </div>
      </CardBody>
      </Card>
      </section>
  <section>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
      <Table aria-label="Security keys table" className="bg-[var(--color-surface)] rounded-2xl" removeWrapper>
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">RISK</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((row) => (
      <TableRow key={row.id} className="hover:bg-[var(--color-background)]/40 transition-colors">
      <TableCell className="text-[var(--color-text)] font-medium">{row.name}</TableCell>
      <TableCell className="text-[var(--color-text)]"><RiskBadge risk={row.risk} /></TableCell>
      <TableCell className="text-[var(--color-text)]">
      <Badge color={row.status === 'active' ? 'success' : 'default'} content={row.status}>
      <span className="text-[var(--color-text)] text-xs">&nbsp;</span>
      </Badge>
      </TableCell>
      <TableCell className="text-[var(--color-text)]">
      <div className="flex gap-2">
      <Tooltip content={<span className="text-[var(--color-text)] text-xs">View</span>}>
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">View</Button>
      </Tooltip>
      <Tooltip content={<span className="text-[var(--color-text)] text-xs">Disable</span>}>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Disable</Button>
      </Tooltip>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      <div className="lg:col-span-1">
      <EncryptionStatus layers={layers} />
      </div>
      </div>
      </section>
      </div>
    </div>
  );
}
