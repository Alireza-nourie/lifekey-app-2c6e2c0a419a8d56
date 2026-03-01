
        import React, { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Input, Button, Switch, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar, Badge, Card, CardBody } from "@heroui/react";
import {
  HomeIcon,
  BookmarkIcon,
  PlusIcon,
  CalendarIcon,
  Cog6ToothIcon,
  BellIcon,
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon,
  UserIcon
} from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [notifications] = useState(3);

  // Theme handling
  const [isLight, setIsLight] = useState(false);
  useEffect(() => {
  const root = document.documentElement;
  if (isLight) {
  root.setAttribute('data-theme', 'light');
  } else {
  root.removeAttribute('data-theme');
  }
  }, [isLight]);

  const toggleTheme = () => setIsLight((v) => !v);

  const navItems = useMemo(() => [
  { to: '/', label: 'Home', icon: HomeIcon },
  { to: '/keys', label: 'Keys', icon: BookmarkIcon },
  { to: '/generate', label: 'Generate Key', icon: PlusIcon },
  { to: '/audit', label: 'Audit Log', icon: CalendarIcon },
  { to: '/settings', label: 'Settings', icon: Cog6ToothIcon },
  ], []);
        return (
            <div className="min-h-screen w-full bg-[var(--color-background)] text-[var(--color-text)]">
    <div className="grid grid-cols-12 gap-0">
    {/* Sidebar */}
    <aside className="hidden md:block md:col-span-3 lg:col-span-2 min-h-screen border-r border-[var(--color-border)]">
    <div className="sticky top-0 p-4 flex flex-col gap-6">
    <div className="flex items-center gap-3 px-2">
    <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)] flex items-center justify-center shadow-primary">
    <span className="text-[var(--color-text)] font-bold text-sm">LK</span>
    </div>
    <span className="text-[var(--color-text)] font-semibold text-lg">LifeKey App</span>
    </div>
    <nav className="flex flex-col gap-1">
    {navItems.map((item) => (
    <NavLink
    key={item.to}
    to={item.to}
    className={({ isActive }) => `group flex items-center gap-3 rounded-xl px-3 py-2 transition-colors duration-200 ${isActive ? 'bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]' : 'hover:bg-[var(--color-surface)]/60 text-[var(--color-text)]'}`}
    >
    <item.icon className={`w-5 h-5 ${location.pathname === item.to ? 'text-[var(--color-primary-light)]' : 'text-[var(--color-text)]'} transition-colors`} />
    <span className={`text-sm ${location.pathname === item.to ? 'text-[var(--color-primary-light)]' : 'text-[var(--color-text)]'}`}>{item.label}</span>
    </NavLink>
    ))}
    </nav>
    <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-4 flex flex-col gap-2">
    <p className="text-[var(--color-text)] text-sm font-semibold">Tip</p>
    <p className="text-[var(--color-text)] text-xs opacity-80">Rotate your keys regularly and enable multi-layer encryption for maximum safety.</p>
    <Button size="sm" className="mt-2 rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Learn more</Button>
    </CardBody>
    </Card>
    </div>
    </aside>

    {/* Main area */}
    <div className="col-span-12 md:col-span-9 lg:col-span-10 min-h-screen">
    {/* Header/Navbar */}
    <Navbar maxWidth="xl" className="sticky top-0 z-40 bg-[var(--color-background)]/90 backdrop-blur-md border-b border-[var(--color-border)] px-2">
    <NavbarContent justify="start" className="md:hidden">
    <NavbarBrand>
    <span className="text-[var(--color-text)] font-semibold">LifeKey App</span>
    </NavbarBrand>
    </NavbarContent>
    <NavbarContent className="flex-1" justify="center">
    <div className="hidden md:flex w-full max-w-xl">
    <Input
    aria-label="Search"
    placeholder="Search keys, tags, activity..."
    value={search}
    onValueChange={setSearch}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    classNames={{
    base: 'w-full',
    inputWrapper: 'input-focus-primary bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl',
    input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70',
    label: 'text-[var(--color-text)]'
    }}
    />
    </div>
    </NavbarContent>
    <NavbarContent justify="end" className="gap-2">
    <Switch
    aria-label="Toggle theme"
    isSelected={isLight}
    onValueChange={toggleTheme}
    size="sm"
    classNames={{
    wrapper: 'rounded-full',
    }}
    >
    <span className="text-[var(--color-text)] text-xs ml-2">{isLight ? 'Light' : 'Dark'}</span>
    </Switch>

    <Dropdown>
    <DropdownTrigger>
    <Button isIconOnly radius="full" variant="flat" className="bg-[var(--color-surface)] border border-[var(--color-border)]">
    <Badge content={notifications} color="danger">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Badge>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Notifications" classNames={{ base: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[240px]' }}>
    <DropdownItem key="n1" className="text-[var(--color-text)]">New login from Chrome</DropdownItem>
    <DropdownItem key="n2" className="text-[var(--color-text)]">Key rotated successfully</DropdownItem>
    <DropdownItem key="n3" className="text-[var(--color-text)]">Backup completed</DropdownItem>
    </DropdownMenu>
    </Dropdown>

    <Dropdown>
    <DropdownTrigger>
    <Button variant="flat" className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] px-2">
    <div className="flex items-center gap-2">
    <Avatar name="EM" size="sm" className="w-7 h-7" />
    <span className="hidden sm:block text-[var(--color-text)] text-sm">E. Mills</span>
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" classNames={{ base: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[220px]' }}>
    <DropdownItem key="profile" className="text-[var(--color-text)]">Profile</DropdownItem>
    <DropdownItem key="settings" className="text-[var(--color-text)]">Settings</DropdownItem>
    <DropdownItem key="logout" color="danger" className="text-[var(--color-text)]">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarContent>
    </Navbar>

    <main className="px-4 sm:px-6 lg:px-8 py-6">
    {children}
    </main>
    </div>
    </div>
    </div>
        );
        }
