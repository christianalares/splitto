import { zodResolver } from "@hookform/resolvers/zod";
import type { UseFormProps } from "react-hook-form";
import { type FieldValues, useForm } from "react-hook-form";
import type * as z4 from "zod/v4/core";

export const useZodForm = <T extends FieldValues>(
  schema: z4.$ZodType<T, T>,
  options?: Omit<UseFormProps<T>, "resolver">,
) => {
  const form = useForm({
    resolver: zodResolver(schema),
    ...options,
  });

  return form;
};
