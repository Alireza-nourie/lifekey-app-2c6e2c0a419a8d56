import BreadcrumbsBar from "../components/BreadcrumbsBar";
import { Avatar, Button, Card, CardBody, CardHeader, Checkbox, Chip, Input, Switch, Tooltip } from "@heroui/react";
import React, { useState } from "react";

export default function Settings() {
    const [name, setName] = useState('E. Mills');
    const [email, setEmail] = useState('e.mills@example.com');
    const [org, setOrg] = useState('LifeKey');
    const [team, setTeam] = useState('Security');
    const [twoFA, setTwoFA] = useState(true);
    const [pin, setPin] = useState(false);
    const [emailAlerts, setEmailAlerts] = useState(true);
    const [pushAlerts, setPushAlerts] = useState(true);
    const [weekly, setWeekly] = useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section>
      <BreadcrumbsBar />
      </section>
  <section>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center gap-3">
      <Avatar name={name} className="w-10 h-10" />
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Profile</h3>
      </CardHeader>
      <CardBody className="p-5 flex flex-col gap-4">
      <Input aria-label="Name" label="Name" labelPlacement="outside-top" value={name} onValueChange={setName} classNames={{ inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)]' }} />
      <Input aria-label="Email" label="Email" labelPlacement="outside-top" value={email} onValueChange={setEmail} classNames={{ inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)]' }} />
      <div className="flex justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save</Button>
      </div>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Organization</h3>
      </CardHeader>
      <CardBody className="p-5 flex flex-col gap-4">
      <Input aria-label="Organization" label="Organization" labelPlacement="outside-top" value={org} onValueChange={setOrg} classNames={{ inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)]' }} />
      <Input aria-label="Team" label="Team" labelPlacement="outside-top" value={team} onValueChange={setTeam} classNames={{ inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)]' }} />
      <div className="flex justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save</Button>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
  <section>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Subscription</h3>
      <Chip size="sm" color="success" variant="flat" className="rounded-xl">Pro</Chip>
      </CardHeader>
      <CardBody className="p-5 flex flex-col gap-3">
      <p className="text-[var(--color-text)]/80 text-sm">Manage your plan and billing details.</p>
      <div className="flex gap-2">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Upgrade</Button>
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Cancel</Button>
      </div>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Security controls</h3>
      </CardHeader>
      <CardBody className="p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between rounded-xl p-3 bg-[var(--color-background)] border border-[var(--color-border)]">
      <span className="text-[var(--color-text)] text-sm">Two-factor authentication</span>
      <Switch isSelected={twoFA} onValueChange={setTwoFA} />
      </div>
      <div className="flex items-center justify-between rounded-xl p-3 bg-[var(--color-background)] border border-[var(--color-border)]">
      <span className="text-[var(--color-text)] text-sm">Rotate all keys</span>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Rotate</Button>
      </div>
      <div className="flex items-center gap-2">
      <Checkbox isSelected={pin} onValueChange={setPin} classNames={{ wrapper:'rounded-md' }}>
      <span className="text-[var(--color-text)] text-sm">Require PIN for exports</span>
      </Checkbox>
      </div>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Notifications</h3>
      </CardHeader>
      <CardBody className="p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between rounded-xl p-3 bg-[var(--color-background)] border border-[var(--color-border)]">
      <span className="text-[var(--color-text)] text-sm">Email alerts</span>
      <Switch isSelected={emailAlerts} onValueChange={setEmailAlerts} />
      </div>
      <div className="flex items-center justify-between rounded-xl p-3 bg-[var(--color-background)] border border-[var(--color-border)]">
      <span className="text-[var(--color-text)] text-sm">Push notifications</span>
      <Switch isSelected={pushAlerts} onValueChange={setPushAlerts} />
      </div>
      <div className="flex items-center justify-between rounded-xl p-3 bg-[var(--color-background)] border border-[var(--color-border)]">
      <span className="text-[var(--color-text)] text-sm">Weekly summary</span>
      <Switch isSelected={weekly} onValueChange={setWeekly} />
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
