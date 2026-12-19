"use client";

import * as React from "react";
import { ChevronsUpDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export type ComboboxOption = {
  value: string;
  label: string;
  hint?: string;
};

export function Combobox({
  id,
  label,
  value,
  onChange,
  options,
  placeholder = "Choose",
  searchPlaceholder = "Search…",
  empty = "Nothing matches.",
  disabled = false,
  className,
  side = "bottom",
  collisionPadding = 8,
  listClassName,
}: {
  id?: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: ComboboxOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  empty?: string;
  disabled?: boolean;
  className?: string;
  side?: "top" | "right" | "bottom" | "left";
  collisionPadding?: number;
  listClassName?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const current = options.find((option) => option.value === value);

  return (
    <Popover open={open} onOpenChange={setOpen} modal>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-label={`${label}: ${current?.label ?? placeholder}`}
          disabled={disabled}
          className={cn(
            "h-11 w-full min-w-0 justify-between gap-2 rounded-2xl border-slate-200 bg-white/80 px-3 font-semibold",
            className,
          )}
        >
          <span className={cn("truncate", !current && "font-normal text-muted-foreground")}>
            {current?.label ?? placeholder}
          </span>
          <ChevronsUpDown className="text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        side={side}
        collisionPadding={collisionPadding}
        className="w-(--radix-popover-trigger-width) min-w-56 gap-0 p-0"
      >
        <Command defaultValue={current ? `${current.label} ${current.value}` : undefined}>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList className={listClassName}>
            <CommandEmpty>{empty}</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={`${option.label} ${option.value}`}
                  data-checked={option.value === value}
                  className="cursor-pointer rounded-xl"
                  onSelect={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                >
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{option.label}</span>
                    {option.hint ? (
                      <span className="block truncate text-[11px] text-muted-foreground">
                        {option.hint}
                      </span>
                    ) : null}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
