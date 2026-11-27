import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { FormSchema } from "./schemas"

export  function Form() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(FormSchema)
  })


  const onSubmit = (data) => console.log(data)


  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="name">Name</label>
      <input
        id="name"
        type="text"
        aria-invalid={errors.name ? "true" : "false"}
        {...register("name", { required: "Name is required" })}
      />
      {errors.name && <p role="alert">{errors.name.message}</p>}
      <input
        id="email"
        type="email"
        aria-invalid={errors.email ? "true" : "false"}
        {...register("email", { required: "Email is required" })}
      />
      {errors.email && <p role="alert">{errors.email.message}</p>}
        <input
            id="password"
            type="password"
            aria-invalid={errors.password ? "true" : "false"}
            {...register("password", { required: "Password is required" })}
        />
      {errors.password && <p role="alert">{errors.password.message}</p>}
        <input
            id="confirmPassword"
            type="password"
            aria-invalid={errors.confirmPassword ? "true" : "false"}
            {...register("confirmPassword", { required: "Please confirm your password" })}
        />
      {errors.confirmPassword && <p role="alert">{errors.confirmPassword.message}</p>}

      <button type="submit">Submit</button>
    </form>
  )
}