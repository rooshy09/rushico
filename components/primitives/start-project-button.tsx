"use client";

import type { ComponentProps } from "react";
import { Button } from "@/components/primitives/button";

type StartProjectButtonProps = Omit<ComponentProps<typeof Button>, "onClick">;

export function StartProjectButton(props: StartProjectButtonProps) {
  return (
    <Button
      {...props}
      onClick={(event) => {
        window.dispatchEvent(
          new CustomEvent("rushico:start-project", {
            detail: { trigger: event.currentTarget },
          }),
        );
      }}
    />
  );
}
