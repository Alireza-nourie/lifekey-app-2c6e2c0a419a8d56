import BreadcrumbsBar from "../components/BreadcrumbsBar";
import PaginationControl from "../components/PaginationControl";
import RiskBadge from "../components/RiskBadge";
import TagChips from "../components/TagChips";
import { AdjustmentsHorizontalIcon, MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline";
import { Badge, Button, Card, CardBody, Chip, Input, Select, SelectItem, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs, Tooltip } from "@heroui/react";
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function Keys() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [tab, setTab] = useState('All');
    const [rows] = useState([
      { id: '1', name: 'Service Account', category: 'API', tags: ['prod','service'], risk: 'low', status: 'active' },
      { id: '2', name: 'Device Vault', category: 'Device', tags: ['edge','iot'], risk: 'medium', status: 'active' },
      { id: '3', name: 'Recovery Seed', category: 'Recovery', tags: ['backup'], risk: 'high', status: 'paused' },
    ]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section>
      <BreadcrumbsBar />
      </section>
  <section>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 grid grid-cols-1 md:grid-cols-4 gap-4">
      {[
      {label:'Security', count: 12, color:'success'},
      {label:'Recovery', count: 4, color:'warning'},
      {label:'API', count: 18, color:'primary'},
      {label:'Device', count: 9, color:'secondary'}
      ].map((k) => (
      <div key={k.label} className="flex items-center justify-between rounded-xl p-4 bg-[var(--color-background)]/40 border border-[var(--color-border)]">
      <div className="flex items-center gap-2">
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{k.label}</Chip>
      </div>
      <Badge content={k.count} color={k.color}>
      <div className="w-3 h-3 rounded-full bg-[var(--color-accent)]/40" />
      </Badge>
      </div>
      ))}
      </CardBody>
      </Card>
      </section>
  <section>
      <div className="flex flex-col md:flex-row items-stretch md:items-end gap-3">
      <div className="flex-1">
      <Input
      aria-label="Search keys"
      placeholder="Search keys..."
      value={search}
      onValueChange={setSearch}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      classNames={{ base:'w-full', inputWrapper:'input-focus-primary bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }}
      />
      </div>
      <div className="w-full md:w-60">
      <Select
      aria-label="Filter by category"
      label="Category"
      selectedKeys={filter ? [filter] : []}
      onSelectionChange={(keys) => setFilter(Array.from(keys)[0] || '')}
      classNames={{ trigger:'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl h-12', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label:'text-[var(--color-text)]' }}
      >
      {['All','Security','Recovery','API','Device'].map((c) => (
      <SelectItem key={c}>{c}</SelectItem>
      ))}
      </Select>
      </div>
      <div className="flex items-center gap-2">
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">
      <AdjustmentsHorizontalIcon className="w-4 h-4 text-[var(--color-text)] mr-1" />
      Filters
      </Button>
      <Link to="/generate">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">
      <PlusIcon className="w-4 h-4 text-[var(--color-text)] mr-1" />
      New Key
      </Button>
      </Link>
      </div>
      </div>
      </section>
  <section>
      <Tabs selectedKey={tab} onSelectionChange={setTab} classNames={{ tabList:'bg-[var(--color-surface)]/60 rounded-xl p-1', cursor:'bg-[var(--color-primary)] rounded-lg', tab:'rounded-lg text-[var(--color-text)]', tabContent:'group-data-[selected=true]:text-[var(--color-text)]' }}>
      {['All','Security','Recovery','API','Device'].map((c) => (
      <Tab key={c} title={<div className="flex items-center gap-2 text-[var(--color-text)]"><span>{c}</span><Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{Math.floor(Math.random()*20)+1}</Chip></div>}>
      <div className="p-3">
      <p className="text-[var(--color-text)]/80 text-sm">Showing {c} keys.</p>
      </div>
      </Tab>
      ))}
      </Tabs>
      </section>
  <section>
      <Table aria-label="All keys table" className="bg-[var(--color-surface)] rounded-2xl" removeWrapper>
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">CATEGORY</TableColumn>
      <TableColumn className="text-[var(--color-text)]">TAGS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">RISK</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((row) => (
      <TableRow key={row.id} className="hover:bg-[var(--color-background)]/40 transition-colors">
      <TableCell className="text-[var(--color-text)] font-medium">{row.name}</TableCell>
      <TableCell className="text-[var(--color-text)]">{row.category}</TableCell>
      <TableCell className="text-[var(--color-text)]"><TagChips tags={row.tags} /></TableCell>
      <TableCell className="text-[var(--color-text)]"><RiskBadge risk={row.risk} description={`Risk: ${row.risk}`} /></TableCell>
      <TableCell className="text-[var(--color-text)]">
      <Badge color={row.status === 'active' ? 'success' : 'default'} content={row.status}>
      <span className="text-[var(--color-text)] text-xs">&nbsp;</span>
      </Badge>
      </TableCell>
      <TableCell className="text-[var(--color-text)]">
      <div className="flex gap-2">
      <Tooltip content={<span className="text-[var(--color-text)] text-xs">View details</span>}>
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">View</Button>
      </Tooltip>
      <Tooltip content={<span className="text-[var(--color-text)] text-xs">Rotate key</span>}>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Rotate</Button>
      </Tooltip>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </section>
  <section>
      <PaginationControl total={10} initialPage={1} />
      </section>
      </div>
    </div>
  );
}
