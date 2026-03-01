
        import React, { useState } from "react";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button } from "@heroui/react";
        export default function ConfirmModal({ title = 'Confirm action', message = 'Are you sure you want to proceed?', triggerLabel = 'Open', onOpenChange, onConfirm, onCancel }) {
  const [open, setOpen] = useState(false);
        return (
            <>
    <Button onPress={() => setOpen(true)} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">{triggerLabel}</Button>
    <Modal isOpen={open} onOpenChange={(o) => { setOpen(o); onOpenChange?.(o); }} classNames={{ base: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-2xl', backdrop: 'bg-[var(--color-background)]/50' }}>
    <ModalContent>
    <ModalHeader className="text-[var(--color-text)]">{title}</ModalHeader>
    <ModalBody>
    <p className="text-[var(--color-text)] text-sm">{message}</p>
    </ModalBody>
    <ModalFooter>
    <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={() => { setOpen(false); onCancel?.(); }}>Cancel</Button>
    <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => { setOpen(false); onConfirm?.(); }}>Confirm</Button>
    </ModalFooter>
    </ModalContent>
    </Modal>
    </>
        );
        }
