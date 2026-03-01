import { Badge, Button, Card, CardBody, Chip, Tooltip } from "@heroui/react";
import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] p-8 sm:p-12">
      <div className="absolute inset-0 bg-[var(--color-background)]/10 mix-blend-overlay" />
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center gap-6">
      <Chip variant="flat" className="rounded-full bg-[var(--color-background)]/20 text-[var(--color-text)] text-xs px-3">Trusted, audited, and encrypted</Chip>
      <h1 className="text-[var(--color-text)] text-4xl md:text-5xl font-extrabold tracking-tight">Security-first key management, simplified</h1>
      <p className="text-[var(--color-text)]/90 text-base md:text-lg max-w-2xl">Generate, categorize, and audit your keys with layered encryption and fine-grained access—without the complexity.</p>
      <div className="flex flex-col sm:flex-row gap-4 mt-2">
      <Link to="/generate">
      <Button size="md" className="rounded-full bg-[var(--color-background)] text-[var(--color-primary)] font-semibold px-8 shadow-primary hover:opacity-90 transition">Create a key</Button>
      </Link>
      <Link to="/keys">
      <Button size="md" variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)] px-8 hover:bg-[var(--color-background)]/10 transition">Browse keys</Button>
      </Link>
      </div>
      <Card className="mt-8 w-full bg-[var(--color-background)]/20 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="text-left">
      <p className="text-[var(--color-text)] font-semibold text-base">Multi-layer encryption</p>
      <p className="text-[var(--color-text)]/80 text-sm">Stack AES-256, RSA-4096, and more with visual strength indicators.</p>
      </div>
      <div className="text-left">
      <p className="text-[var(--color-text)] font-semibold text-base">Real-time audit trail</p>
      <p className="text-[var(--color-text)]/80 text-sm">Every access, rotation, and export is logged and filterable.</p>
      </div>
      <div className="text-left">
      <p className="text-[var(--color-text)] font-semibold text-base">Role-based access</p>
      <p className="text-[var(--color-text)]/80 text-sm">Assign granular privileges and automate key rotation.</p>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>

  <section>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[{title:'AES-256', desc:'Symmetric encryption for speed and security'}, {title:'RSA-4096', desc:'Asymmetric encryption for key exchange'}, {title:'Argon2', desc:'Memory-hard hashing for secrets'}].map((item) => (
      <Card key={item.title} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] font-semibold">{item.title}</span>
      <Tooltip content={<span className="text-[var(--color-text)] text-xs">{item.desc}</span>}>
      <Badge color="success" content="Enabled">
      <div className="w-2 h-2 rounded-full bg-[var(--color-secondary)]" />
      </Badge>
      </Tooltip>
      </div>
      <p className="text-[var(--color-text)]/80 text-sm">{item.desc}</p>
      <div className="flex gap-2">
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Layer</Chip>
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-accent)]/15 text-[var(--color-accent)]">Strong</Chip>
      </div>
      </CardBody>
      </Card>
      ))}
      </div>
      </section>
  <section>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
      {title:'Unified dashboard', desc:'Overview of keys, risk, and encryption at a glance.'},
      {title:'Powerful filters', desc:'Search by tag, category, risk, or last rotation.'},
      {title:'Export-ready', desc:'Export audit logs and key metadata safely.'}
      ].map((f) => (
      <Card key={f.title} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-[var(--color-primary)]/20 transition-shadow">
      <CardBody className="p-6 flex flex-col gap-3">
      <span className="text-[var(--color-text)] font-semibold">{f.title}</span>
      <p className="text-[var(--color-text)]/80 text-sm">{f.desc}</p>
      <div className="flex gap-2">
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">Secure</Chip>
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Fast</Chip>
      </div>
      <div className="pt-2">
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Learn more</Button>
      </div>
      </CardBody>
      </Card>
      ))}
      </div>
      </section>
  <section>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="text-center md:text-left">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Get started</h3>
      <p className="text-[var(--color-text)]/80 text-sm">Create your first key or explore your existing keys.</p>
      </div>
      <div className="flex gap-3">
      <Link to="/generate"><Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Generate key</Button></Link>
      <Link to="/keys"><Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">View keys</Button></Link>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
