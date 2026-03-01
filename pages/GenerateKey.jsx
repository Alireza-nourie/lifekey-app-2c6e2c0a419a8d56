import BreadcrumbsBar from "../components/BreadcrumbsBar";
import EncryptionStatus from "../components/EncryptionStatus";
import { Button, Card, CardBody, CardHeader, Checkbox, Chip, Input, Select, SelectItem, Switch, Textarea } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function GenerateKey() {
    const [name, setName] = useState("");
    const [type, setType] = useState("");
    const [desc, setDesc] = useState("");
    const [tags, setTags] = useState("");
    const [multi, setMulti] = useState(false);
    const [audit, setAudit] = useState(false);
    const [rotation, setRotation] = useState(false);
    const [prepared, setPrepared] = useState(false);
    const computedTags = useMemo(() => tags.split(',').map(t => t.trim()).filter(Boolean), [tags]);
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 flex flex-col gap-6">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Key details</h3>
      </CardHeader>
      <CardBody className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
      <Input aria-label="Key name" label="Name" labelPlacement="outside-top" value={name} onValueChange={setName} classNames={{ inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }} placeholder="e.g., Service Account" />
      <Select aria-label="Key type" label="Type" selectedKeys={type ? [type] : []} onSelectionChange={(keys) => setType(Array.from(keys)[0] || '')} classNames={{ trigger:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label:'text-[var(--color-text)]' }}>
      {['Security','Recovery','API','Device'].map((t) => (<SelectItem key={t}>{t}</SelectItem>))}
      </Select>
      <Textarea aria-label="Description" label="Description" labelPlacement="outside-top" minRows={3} value={desc} onValueChange={setDesc} classNames={{ inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }} placeholder="Optional notes..." className="md:col-span-2" />
      <Input aria-label="Tags" label="Tags (comma separated)" labelPlacement="outside-top" value={tags} onValueChange={setTags} classNames={{ inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }} placeholder="prod, service" className="md:col-span-2" />
      <div className="flex items-center justify-between md:col-span-2 rounded-xl p-3 bg-[var(--color-background)] border border-[var(--color-border)]">
      <div className="flex flex-col">
      <span className="text-[var(--color-text)] text-sm font-medium">Enable multi-layer encryption</span>
      <span className="text-[var(--color-text)]/80 text-xs">Recommended for sensitive keys</span>
      </div>
      <Switch isSelected={multi} onValueChange={setMulti} />
      </div>
      <div className="flex items-center gap-4 md:col-span-2">
      <Checkbox isSelected={audit} onValueChange={setAudit} classNames={{ wrapper:'rounded-md' }}>
      <span className="text-[var(--color-text)] text-sm">Enable detailed audit</span>
      </Checkbox>
      <Checkbox isSelected={rotation} onValueChange={setRotation} classNames={{ wrapper:'rounded-md' }}>
      <span className="text-[var(--color-text)] text-sm">Auto-rotate monthly</span>
      </Checkbox>
      </div>
      <div className="md:col-span-2 flex gap-2">
      {computedTags.map((t) => (<Chip key={t} size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{t}</Chip>))}
      </div>
      <div className="md:col-span-2 flex justify-end gap-2 pt-2">
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={() => { setName(''); setType(''); setDesc(''); setTags(''); setMulti(false); setAudit(false); setRotation(false); }}>Reset</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => setPrepared(true)}>Prepare</Button>
      </div>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Review</h3>
      </CardHeader>
      <CardBody className="p-5 flex flex-col gap-3">
      {!prepared ? (
      <p className="text-[var(--color-text)]/80 text-sm">Fill in the details and click Prepare to review configuration.</p>
      ) : (
      <div className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] p-4 font-mono text-xs text-[var(--color-text)] whitespace-pre-wrap">
      {`Name: ${name || '-'}\nType: ${type || '-'}\nTags: ${computedTags.join(', ') || '-'}\nMulti-layer: ${multi ? 'Yes' : 'No'}\nAudit: ${audit ? 'On' : 'Off'}\nRotation: ${rotation ? 'On' : 'Off'}`}
      </div>
      )}
      <div className="flex justify-end gap-2">
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={() => setPrepared(false)}>Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" isDisabled={!prepared}>Confirm & Create</Button>
      </div>
      </CardBody>
      </Card>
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
