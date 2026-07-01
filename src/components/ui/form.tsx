"use client"

import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import {
  FormProvider as RHFProvider,
  useFormContext,
  type FieldValues,
} from "react-hook-form"

import { cn } from "@/lib/utils"

// ── Form Provider ───────────────────────────────────────────
const FormProvider = RHFProvider

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends keyof TFieldValues & string = keyof TFieldValues & string,
> = {
  name: TName
}

const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue
)

function FormField<
  TFieldValues extends FieldValues,
  TName extends keyof TFieldValues & string,
>({
  name,
  children,
}: {
  name: TName
  children: React.ReactNode
}) {
  return (
    <FormFieldContext.Provider value={{ name }}>
      {children}
    </FormFieldContext.Provider>
  )
}

function useFormField() {
  const fieldContext = React.useContext(FormFieldContext)
  const formContext = useFormContext()

  if (!fieldContext.name) {
    throw new Error("useFormField should be used within <FormField>")
  }

  const fieldState = formContext.getFieldState(fieldContext.name)

  return {
    name: fieldContext.name,
    error: fieldState.error,
    invalid: fieldState.invalid,
  }
}

// ── Form Item ───────────────────────────────────────────────
function FormItem({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="form-item"
      className={cn("space-y-2", className)}
      {...props}
    />
  )
}

// ── Form Label ──────────────────────────────────────────────
function FormLabel({
  className,
  ...props
}: FieldPrimitive.Label.Props) {
  const { error } = useFormField()

  return (
    <FieldPrimitive.Label
      data-slot="form-label"
      className={cn(
        "font-heading text-sm font-medium leading-none",
        error && "text-destructive",
        className
      )}
      {...props}
    />
  )
}

// ── Form Control ────────────────────────────────────────────
function FormControl({
  children,
}: {
  children: React.ReactNode
}) {
  const { error } = useFormField()

  return (
    <div data-slot="form-control" aria-invalid={!!error}>
      {children}
    </div>
  )
}

// ── Form Description ────────────────────────────────────────
function FormDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="form-description"
      className={cn("text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

// ── Form Message ────────────────────────────────────────────
function FormMessage({
  className,
}: {
  className?: string
}) {
  const { error } = useFormField()

  if (!error) return null

  return (
    <p
      data-slot="form-message"
      className={cn("text-xs font-medium text-destructive", className)}
    >
      {error.message as string}
    </p>
  )
}

export {
  FormProvider,
  FormField,
  useFormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
}
