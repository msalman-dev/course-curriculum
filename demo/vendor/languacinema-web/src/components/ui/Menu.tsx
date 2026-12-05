'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * A dropdown menu (button + role="menu"): arrow keys move between items, Escape and outside
 * clicks close it, focus returns to the button. Items are <MenuItem> (buttons or links).
 */
export function Menu({
  trigger,
  label,
  children,
  align = 'end',
  className,
  triggerClassName,
}: {
  /** Visible content of the button. */
  trigger: React.ReactNode;
  /** Accessible name, when the trigger has no visible text (else it's the trigger's text). */
  label?: string;
  children: React.ReactNode | ((close: () => void) => React.ReactNode);
  align?: 'start' | 'end';
  className?: string;
  triggerClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  const items = () => Array.from(menu.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])') ?? []);
  const close = useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) button.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    items()[0]?.focus();
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) close(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open, close]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const list = items();
    const i = list.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'Escape') {
      // Only the menu closes, not a dialog the menu sits in.
      e.stopPropagation();
      close();
    } else if (e.key === 'ArrowDown') list[(i + 1) % list.length]?.focus();
    else if (e.key === 'ArrowUp') list[(i - 1 + list.length) % list.length]?.focus();
    else if (e.key === 'Home') list[0]?.focus();
    else if (e.key === 'End') list[list.length - 1]?.focus();
    else if (e.key === 'Tab') close(false);
    else return;
    if (e.key !== 'Tab') e.preventDefault();
  };

  return (
    <div ref={root} className="relative" onKeyDown={open ? onKeyDown : undefined}>
      <button
        ref={button}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={label}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' && !open) {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className={triggerClassName}
      >
        {trigger}
      </button>
      {open && (
        <div
          ref={menu}
          id={id}
          role="menu"
          className={cn(
            'absolute top-full z-50 mt-2 min-w-[14rem] origin-top animate-scale-in rounded-2xl border bg-popover p-1.5 text-popover-foreground shadow-lift',
            align === 'end' ? 'end-0' : 'start-0',
            className
          )}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('[role="menuitem"]')) close(false);
          }}
        >
          {typeof children === 'function' ? children(() => close()) : children}
        </div>
      )}
    </div>
  );
}

const itemClass =
  'flex w-full items-center gap-3 rounded-xl px-3 py-2 text-start text-sm transition-colors hover:bg-accent focus:bg-accent focus:outline-none aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0';

export const menuItemClass = (opts?: { selected?: boolean; destructive?: boolean }) =>
  cn(itemClass, opts?.selected && 'bg-accent font-medium text-accent-foreground', opts?.destructive && 'text-destructive');

export function MenuItem({
  className,
  selected,
  destructive,
  disabled,
  onClick,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean; destructive?: boolean }) {
  return (
    <button
      type="button"
      role="menuitem"
      tabIndex={-1}
      {...props}
      aria-disabled={disabled || undefined}
      aria-current={selected || undefined}
      className={cn(menuItemClass({ selected, destructive }), className)}
      onClick={disabled ? undefined : onClick}
    />
  );
}

export function MenuLabel({ children }: { children: React.ReactNode }) {
  return <div className="px-3 pb-1 pt-2 text-xs font-semibold text-muted-foreground">{children}</div>;
}

export function MenuSeparator() {
  return <div role="separator" className="-mx-1.5 my-1.5 h-px bg-border" />;
}
