import { Request, Response } from 'express';
import Appointment from '../models/appointment.model';
import Service from '../models/Service.model';
import Stylist from '../models/Stylist.model';
import Customer from "../models/Customer.model";
import { AuthRequest } from '../middlewares/auth.middleware';

export const createAppointment = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const { serviceId, stylistId, start, end, notes } = req.body;

    if (!serviceId || !stylistId || !start || !end) {
      return res.status(400).json({ message: 'Datos incompletos' });
    }

    // Validar servicio y estilista
    const service = await Service.findByPk(serviceId);
    const stylist = await Stylist.findByPk(stylistId);

    if (!service || !stylist) {
      return res.status(404).json({ message: 'Servicio o estilista no existe' });
    }

    // Validar conflicto de horario
    const conflict = await Appointment.findOne({
      where: {
        stylistId,
        start,
        end,
        status: ['scheduled', 'confirmed'],
      },
    });

    if (conflict) {
      return res.status(409).json({ message: 'Horario no disponible' });
    }

    const appointment = await Appointment.create({
      userId,
      serviceId,
      stylistId,
      start,
      end,
      notes,
      status: 'scheduled',
    });

    return res.status(201).json(appointment);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Error creando la cita' });
  }
};

export const getMyAppointments = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Usuario no autenticado" });

    // Obtener Customer asociado al usuario
    const customer = await Customer.findOne({ where: { userId: req.user.userId } });
    if (!customer) return res.status(404).json({ message: "Cliente no encontrado" });

    // Obtener citas con Service y Stylist
    const appointments = await Appointment.findAll({
      where: { userId: customer.id },
      include: [Service, Stylist],
      order: [["start", "ASC"]],
    });

    return res.json(appointments);
  } catch (error) {
    console.error("Error en getMyAppointments:", error);
    return res.status(500).json({ message: "Error obteniendo citas" });
  }
};

// export const getAllAppointments = async (_req: Request, res: Response) => {
//   try {
//     const appointments = await Appointment.findAll({
//       include: [Service, Stylist],
//       order: [['start', 'ASC']],
//     });

//     return res.json(appointments);
//   } catch (error) {
//     return res.status(500).json({ message: 'Error obteniendo citas' });
//   }
// };

// ======================================
// ADMIN - OBTENER TODAS LAS CITAS
// ======================================
export const getAllAppointments = async (_req: Request, res: Response) => {
  try {
    const appointments = await Appointment.findAll({
      include: [
        { model: Service },
        { model: Stylist },
        { model: Customer },
      ],
      order: [["start", "DESC"]],
    });

    return res.json(appointments);
  } catch (error) {
    console.error("getAllAppointments:", error);
    return res.status(500).json({ message: "Error obteniendo citas" });
  }
};

export const cancelAppointment = async (req: AuthRequest, res: Response) => {
  try {
    // Verificar que el usuario esté autenticado
    if (!req.user) return res.status(401).json({ message: "Usuario no autenticado" });

    // Obtener ID de la cita desde params
    const appointmentId = Number(req.params.id);
    if (isNaN(appointmentId)) return res.status(400).json({ message: "ID de cita inválido" });

    // Buscar el Customer asociado al usuario
    const customer = await Customer.findOne({ where: { userId: req.user.userId } });
    if (!customer) return res.status(404).json({ message: "Cliente no encontrado" });

    // Buscar la cita que pertenezca al cliente
    const appointment = await Appointment.findOne({
      where: { id: appointmentId, userId: customer.id },
    });
    if (!appointment) return res.status(404).json({ message: "Cita no encontrada" });

    // Solo se puede cancelar si no está ya cancelada
    if (appointment.status === 'cancelled') {
      return res.status(400).json({ message: "La cita ya está cancelada" });
    }

    // Actualizar estado a cancelada
    appointment.status = 'cancelled';
    await appointment.save();

    return res.json({ success: true, message: "Cita cancelada correctamente" });
  } catch (error) {
    console.error("Error en cancelAppointment:", error);
    return res.status(500).json({ message: "No se pudo cancelar la cita" });
  }
};

// export const confirmAppointment = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;

//     const appointment = await Appointment.findByPk(id);

//     if (!appointment) {
//       return res.status(404).json({ message: 'Cita no encontrada' });
//     }

//     appointment.status = 'confirmed';
//     await appointment.save();

//     return res.json({ message: 'Cita confirmada' });
//   } catch (error) {
//     return res.status(500).json({ message: 'Error confirmando cita' });
//   }
// };

// ======================================
// ADMIN - CONFIRMAR CITA
// ======================================
export const confirmAppointment = async (req: Request, res: Response) => {
  try {
    const appointmentId = Number(req.params.id);

    const appointment = await Appointment.findByPk(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: "Cita no encontrada" });
    }

    appointment.status = "confirmed";
    await appointment.save();

    return res.json({
      success: true,
      message: "Cita confirmada",
    });
  } catch (error) {
    console.error("confirmAppointment:", error);
    return res.status(500).json({ message: "Error confirmando cita" });
  }
};
