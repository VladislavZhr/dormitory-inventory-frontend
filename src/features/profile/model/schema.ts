// TypeScript strict
import { z } from "zod";

// Валідація форми (UI)
export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Введіть поточний пароль"),
    newPassword: z.string().min(8, "Новий пароль має містити щонайменше 8 символів"),
    confirmPassword: z.string().min(8, "Підтвердьте новий пароль"),
  })
  .refine((v) => v.newPassword === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Паролі не збігаються",
  });

export type ChangePasswordDto = z.infer<typeof changePasswordSchema>;

// Валідація API-payload (бекенд очікує саме таку форму)
export const changePasswordApiReqSchema = z.object({
  oldPassword: z.string().min(1),
  newPassword: z.string().min(8),
});
export type ChangePasswordApiReq = z.infer<typeof changePasswordApiReqSchema>;
