import { Request, Response } from "express";
import Appointment from "../models/appointment.model";
import User from "../models/user.model";
import Customer from "../models/Customer.model";
import Stylist from "../models/Stylist.model";

/**
 * GET /admin/dashboard
 * Métricas generales para panel de administración
 */
export const getDashboardStats = async (_req: Request, res: Response) => {
  try {
    const [
      totalAppointments,
      confirmedAppointments,
      cancelledAppointments,
      totalCustomers,
      totalStylists,
    ] = await Promise.all([
      Appointment.count(),
      Appointment.count({ where: { status: "CONFIRMED" } }),
      Appointment.count({ where: { status: "CANCELLED" } }),
      Customer.count(),
      Stylist.count(),
    ]);

    res.json({
      appointments: {
        total: totalAppointments,
        confirmed: confirmedAppointments,
        cancelled: cancelledAppointments,
      },
      customers: totalCustomers,
      stylists: totalStylists,
    });
  } catch (error) {
    console.error("Admin dashboard error:", error);
    res.status(500).json({ message: "Error obteniendo métricas" });
  }
};

/**
 * GET /admin/appointments
 * Lista completa de citas (admin)
 */
// export const getAllAppointments = async (_req: Request, res: Response) => {
//   try {
//     const appointments = await Appointment.findAll({
//       order: [["start", "DESC"]],
//       include: [
//         {
//           model: Customer,
//           attributes: ["id", "firstName", "lastName", "phone"],
//           include: [{ model: User, attributes: ["email"] }],
//         },
//         {
//           model: Stylist,
//           attributes: ["id", "name"],
//         },
//       ],
//     });

//     res.json(appointments);
//   } catch (error) {
//     console.error("Get appointments error:", error);
//     res.status(500).json({ message: "Error obteniendo citas" });
//   }
// };

export const getAllAppointments = async (_req: Request, res: Response) => {
  try {
    const appointments = await Appointment.findAll({
      order: [["start", "DESC"]],
      include: [
        {
          model: Customer,
          attributes: ["id", "firstName", "lastName"],
          include: [{ model: User, attributes: ["email"] }],
        },
        {
          model: Stylist,
          attributes: ["id", "name"],
        },
      ],
    });

    const normalized = appointments.map((a: any) => ({
      id: String(a.id),
      customerId: String(a.Customer?.id ?? ""),
      customerName: a.Customer
        ? `${a.Customer.firstName} ${a.Customer.lastName}`
        : "",
      serviceId: String(a.serviceId ?? ""), // ⚠️ ajusta si tu modelo usa otro nombre
      stylistId: String(a.Stylist?.id ?? ""),
      start: a.start,
      end: a.end,
      status: a.status?.toLowerCase() || "scheduled",
    }));

    res.json(normalized);
  } catch (error) {
    console.error("Get appointments error:", error);
    res.status(500).json({ message: "Error obteniendo citas" });
  }
};

/**
 * PATCH /admin/appointments/:id/confirm
 */
export const confirmAppointment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findByPk(id);
    if (!appointment) {
      return res.status(404).json({ message: "Cita no encontrada" });
    }

    appointment.status = "CONFIRMED";
    await appointment.save();

    res.json({
      message: "Cita confirmada",
      appointment,
    });
  } catch (error) {
    console.error("Confirm appointment error:", error);
    res.status(500).json({ message: "Error confirmando cita" });
  }
};

/**
 * PATCH /admin/appointments/:id/cancel
 */
export const cancelAppointmentByAdmin = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findByPk(id);
    if (!appointment) {
      return res.status(404).json({ message: "Cita no encontrada" });
    }

    appointment.status = "CANCELLED";
    await appointment.save();

    res.json({
      message: "Cita cancelada",
      appointment,
    });
  } catch (error) {
    console.error("Cancel appointment error:", error);
    res.status(500).json({ message: "Error cancelando cita" });
  }
};
