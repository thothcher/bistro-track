import type { ComponentProps } from "react";

type CheckboxProps = Omit<ComponentProps<"input">, "type"> & { indeterminate?: boolean };

// A real checkbox (the keyboard and screen readers know it), with the third state
// "some are selected" that HTML only allows from JavaScript.
export function Checkbox({ indeterminate = false, ...props }: CheckboxProps) {
  return (
    <input
      type="checkbox"
      className="size-4 accent-primary"
      ref={(el) => {
        if (el) el.indeterminate = indeterminate && !props.checked;
      }}
      {...props}
    />
  );
}
