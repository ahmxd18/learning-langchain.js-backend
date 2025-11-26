import { z } from "zod"

export const AskResultSchema = z.object({
  hotelName: z
    .string()
    .min(1, "Hotel name cannot be empty.")
    .max(200, "Hotel name is too long.")
    .nullable()
    .describe("Name of the hotel the user wants to reserve or cancel."),

  hotelAddress: z
    .string()
    .min(1, "Hotel address cannot be empty.")
    .max(300, "Hotel address is too long.")
    .nullable()
    .describe("Address or location of the hotel, if provided."),

  reservationDate: z
    .string()
    .regex(
      /^([0-2]\d|3[01])-(0\d|1[0-2])-\d{4}$/,
      "reservationDate must be in DD-MM-YYYY format."
    )
    .nullable()
    .describe(
      "Final parsed reservation date in DD-MM-YYYY format (e.g., 29-11-2025)."
    ),

  reservationTime: z
    .string()
    .regex(
      /^([01]\d|2[0-3]):([0-5]\d)$/,
      "reservationTime must be in 24-hour HH:MM format."
    )
    .nullable()
    .describe(
      "Final parsed reservation time in 24-hour HH:MM format (e.g., 19:00)."
    ),

  reservationForPersons: z
    .number()
    .int()
    .min(1, "Minimum 1 person required.")
    .max(50, "Reservations for more than 50 people are not supported.")
    .nullable()
    .describe("Number of guests for the reservation."),

  action: z
    .enum(["reserve", "cancel", "modify", "unknown"])
    .describe("Intent detected from the user's message.")

})

export type AskResult = z.infer<typeof AskResultSchema>