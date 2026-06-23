import { Request, Response } from "express";
import Reservation from "../models/Reservation";
import { sendWhatsAppUpdate } from "../services/whatsappService";

export const createReservation = async (req: Request & { userId?: string }, res: Response) => {
  try {
    const { name, phone, date, time, guests, note } = req.body;
    
    if (!name || !phone || !date || !time || !guests) {
      return res.status(400).json({ message: "Please provide all required fields" });
    }

    const reservation = await Reservation.create({
      user: req.userId || null,
      name,
      phone,
      date,
      time,
      guests: parseInt(guests),
      note
    });

    res.status(201).json({ message: "Reservation created successfully", reservation });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error creating reservation" });
  }
};

export const getMyReservations = async (req: Request & { userId?: string }, res: Response) => {
  try {
    if (!req.userId) return res.status(401).json({ message: "Unauthorized" });
    const reservations = await Reservation.find({ user: req.userId }).sort({ date: 1, time: 1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: "Server error fetching reservations" });
  }
};

export const getAllReservations = async (req: Request, res: Response) => {
  try {
    const reservations = await Reservation.find().sort({ date: 1, time: 1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: "Server error fetching all reservations" });
  }
};

export const updateReservationStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const reservation = await Reservation.findByIdAndUpdate(id, { status }, { new: true });
    
    if (!reservation) {
      return res.status(404).json({ message: "Reservation not found" });
    }

    // Trigger WhatsApp Notification
    // We reuse the whatsappService, but we'll need to modify it or just pass a generic status string 
    // that fits the reservation context if possible. 
    // Actually, whatsappService is tightly coupled to orders right now with "orderId".
    // Let's pass 'reservation' as the ID to differentiate, or we will update whatsappService later!
    if (reservation.phone) {
      await sendWhatsAppUpdate(reservation.phone, `RES-${reservation._id.toString()}`, status, reservation.name);
    }

    res.json(reservation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error updating reservation" });
  }
};
