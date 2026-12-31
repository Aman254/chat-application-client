"use client";

import { useState, type ComponentProps } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

import { Input } from "./input";

type PasswordInputProps = Omit<
  ComponentProps<typeof Input>,
  "type" | "icon" | "endAdornment"
>;

export function PasswordInput(props: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      {...props}
      type={visible ? "text" : "password"}
      icon={<LockKeyhole size={18} strokeWidth={1.7} />}
      endAdornment={
        <button
          type="button"
          disabled={props.disabled}
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((previous) => !previous)}
          className="flex size-7 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-primary"
        >
          {visible ? (
            <EyeOff size={18} strokeWidth={1.7} />
          ) : (
            <Eye size={18} strokeWidth={1.7} />
          )}
        </button>
      }
    />
  );
}
