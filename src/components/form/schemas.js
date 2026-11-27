import * as z from "zod";

export const FormSchema = z.object({
  name: z.string().min(2, { error: "Вкажіть ім’я (мінімум 2 символи)" }),
  email: z.email({ error: "Вкажіть коректну електронну адресу" }),
  password: z.string().min(8, { error: "Пароль має містити щонайменше 8 символів" }),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  error: "Паролі не збігаються",
  path: ["confirmPassword"],
});

const result = FormSchema.safeParse({
  name: "Олена",
  email: "olena@example.com",
  password: "secure123",
  confirmPassword: "secure123",
});

if (!result.success) {
  console.log(result.error.issues);
} else {
  console.log("Форма валідна:", result.data);
}