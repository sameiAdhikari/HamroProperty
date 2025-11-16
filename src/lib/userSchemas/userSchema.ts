import z, { string } from "zod";
const contactUserSchema = z.object({
  name: z.string().regex(/^[a-zA-Z\s]/g, "Only letters and space is allowled"),
  //   name: z.string().min(3, "less than 3"),
  emailAddress: z.email("email is not valid (example12@gmail.com)"),
  phoneNumber: z
    .string()
    .regex(/^(\+)?[0-9]{5,}/g, "Only numbers are allowled"),
  message: z.string().min(10, "message are required"),
});

export default contactUserSchema;
export type contactUserSchemaProps = z.infer<typeof contactUserSchema>;
