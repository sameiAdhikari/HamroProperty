import z from "zod";
const date = new Date().toISOString();
const scheduleVisitSchema = z.object({
  scheduleDate: z.date(),
  scheduleTime: z.string("please select your preferred a time").min(1),
  contactNumber: z
    .string()
    .regex(/^(\+)?[0-9]{5,}/g, "Only country code and number are allowed"),
  specialMessage: z.string(),
});
export default scheduleVisitSchema;
export type ScheduleVisitSchemaProps = z.infer<typeof scheduleVisitSchema>;
