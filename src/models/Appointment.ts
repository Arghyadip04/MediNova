import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IAppointment extends Document {
  patientId: string;
  patientName: string;
  phone: string;
  doctor: string;
  department: string;
  appointmentDate: Date;
  appointmentTime: string;
  reason: string;
  status: "Pending" | "Confirmed" | "Cancelled";
}

const AppointmentSchema = new Schema<IAppointment>(
  {
    patientId: {
      type: String,
      required: true,
    },

    patientName: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    doctor: {
      type: String,
      required: true,
    },

    department: {
      type: String,
      required: true,
    },

    appointmentDate: {
      type: Date,
      required: true,
    },

    appointmentTime: {
      type: String,
      required: true,
    },

    reason: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

export default models.Appointment ||
  model<IAppointment>("Appointment", AppointmentSchema);