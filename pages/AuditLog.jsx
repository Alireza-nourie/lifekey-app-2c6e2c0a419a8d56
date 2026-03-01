import BreadcrumbsBar from "../components/BreadcrumbsBar";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Badge, Button, Card, CardBody, CardHeader, Chip, Input, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tooltip } from "@heroui/react";
import React, { useState } from "react";

export default function AuditLog() {
    const [query, setQuery] = useState("");
    const [level, setLevel] = useState("All");
    const [rows] = useState([
      { time: '10:21', actor: 'Alice', action: 'Rotated', target: 'Service Account', level: 'Info' },
      { time: '10:30', actor: 'System', action: 'Backup', target: 'Recovery Seed', level: 'Info' },
      { time: '11:02', actor: 'Bob', action: 'Failed login', target: 'Admin Panel', level: 'Warning' },
      { time: '11:10', actor: 'Bob', action: 'Revoked', target: 'Legacy Client', level: 'Error' },
    ]);
    const [anomalies] = useState([
      { title: 'Excessive failures', detail: 'Multiple failed logins detected', severity: 'high' },
      { title: 'Rotation overdue', detail: 'Key rotation overdue for 3 keys', severity: 'medium' },
    ]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section>
      <BreadcrumbsBar />
      </section>
  <section>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
      <div className="md:col-span-2">
      <Input aria-label="Search logs" placeholder="Search logs..." value={query} onValueChange={setQuery} startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />} classNames={{ base:'w-full', inputWrapper:'input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-2xl', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }} />
      </div>
      <Select aria-label="Level" label="Level" selectedKeys={level ? [level] : []} onSelectionChange={(keys) => setLevel(Array.from(keys)[0] || '')} classNames={{ trigger:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-2xl h-12', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label:'text-[var(--color-text)]' }}>
      {['All','Info','Warning','Error'].map((l) => (<SelectItem key={l}>{l}</SelectItem>))}
      </Select>
      <div className="flex gap-2">
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={() => { setQuery(''); setLevel('All'); }}>Reset</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Apply</Button>
      </div>
      </CardBody>
      </Card>
      </section>
  <section>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
      <Table aria-label="Audit table" className="bg-[var(--color-surface)] rounded-2xl" removeWrapper>
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">TIME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTOR</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTION</TableColumn>
      <TableColumn className="text-[var(--color-text)]">TARGET</TableColumn>
      <TableColumn className="text-[var(--color-text)]">LEVEL</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((r, idx) => (
      <TableRow key={idx} className="hover:bg-[var(--color-background)]/40 transition-colors">
      <TableCell className="text-[var(--color-text)]">{r.time}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.actor}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.action}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.target}</TableCell>
      <TableCell className="text-[var(--color-text)]">
      <Badge color={r.level === 'Error' ? 'danger' : r.level === 'Warning' ? 'warning' : 'default'} content={r.level}>
      <span className="text-[var(--color-text)] text-xs">&nbsp;</span>
      </Badge>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      <div className="lg:col-span-1">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h4 className="text-[var(--color-text)] font-semibold">Anomalies</h4>
      </CardHeader>
      <CardBody className="p-5 flex flex-col gap-3">
      {anomalies.map((a, i) => (
      <div key={i} className="rounded-xl p-3 bg-[var(--color-background)] border border-[var(--color-border)] flex items-center justify-between">
      <div className="flex flex-col">
      <span className="text-[var(--color-text)] text-sm font-medium">{a.title}</span>
      <span className="text-[var(--color-text)]/80 text-xs">{a.detail}</span>
      </div>
      <Badge color={a.severity === 'high' ? 'danger' : 'warning'} content={a.severity}>
      <span className="text-[var(--color-text)] text-xs">&nbsp;</span>
      </Badge>
      </div>
      ))}
      </CardBody>
      </Card>
      </div>
      </div>
      </section>
      </div>
    </div>
  );
}
