"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { zodResolver } from "@hookform/resolvers/zod"
import { SubmitHandler, useForm } from "react-hook-form"
import { z } from "zod"

const formSchema = z
  .object({
    name: z
      .string({ coerce: true })
      .min(3, "3 min pls")
      .max(255, "255 max pls"),
  })
  .required()

type FormInput = z.infer<typeof formSchema>

export default function EventCreationForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormInput>({ resolver: zodResolver(formSchema) })
  const watchName = watch("name")
  const onSubmit: SubmitHandler<FormInput> = (data) => console.log(data)
  return (
    <>
      <h2 className="py-8 text-4xl font-bold">
        {watchName ? watchName : "Event creation"}
      </h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="py-4 flex flex-col gap-2">
          <Label htmlFor="name">Event name</Label>
          <Input id="name" autoComplete="off" {...register("name")} />
          {errors.name && (
            <p className="text-sm text-muted-foreground">
              {errors.name.message}
            </p>
          )}
        </div>

        <Button type="submit" variant="default">
          Submit
        </Button>
      </form>
    </>
  )
}
