"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateReservationStatus = exports.getAllReservations = exports.getMyReservations = exports.createReservation = void 0;
const Reservation_1 = __importDefault(require("../models/Reservation"));
const whatsappService_1 = require("../services/whatsappService");
const createReservation = async (req, res) => {
    try {
        const { name, phone, date, time, guests, note } = req.body;
        if (!name || !phone || !date || !time || !guests) {
            return res.status(400).json({ message: "Please provide all required fields" });
        }
        const reservation = await Reservation_1.default.create({
            user: req.userId || null,
            name,
            phone,
            date,
            time,
            guests: parseInt(guests),
            note
        });
        res.status(201).json({ message: "Reservation created successfully", reservation });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error creating reservation" });
    }
};
exports.createReservation = createReservation;
const getMyReservations = async (req, res) => {
    try {
        if (!req.userId)
            return res.status(401).json({ message: "Unauthorized" });
        const reservations = await Reservation_1.default.find({ user: req.userId }).sort({ date: 1, time: 1 });
        res.json(reservations);
    }
    catch (error) {
        res.status(500).json({ message: "Server error fetching reservations" });
    }
};
exports.getMyReservations = getMyReservations;
const getAllReservations = async (req, res) => {
    try {
        const reservations = await Reservation_1.default.find().sort({ date: 1, time: 1 });
        res.json(reservations);
    }
    catch (error) {
        res.status(500).json({ message: "Server error fetching all reservations" });
    }
};
exports.getAllReservations = getAllReservations;
const updateReservationStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const reservation = await Reservation_1.default.findByIdAndUpdate(id, { status }, { new: true });
        if (!reservation) {
            return res.status(404).json({ message: "Reservation not found" });
        }
        // Trigger WhatsApp Notification
        // We reuse the whatsappService, but we'll need to modify it or just pass a generic status string 
        // that fits the reservation context if possible. 
        // Actually, whatsappService is tightly coupled to orders right now with "orderId".
        // Let's pass 'reservation' as the ID to differentiate, or we will update whatsappService later!
        if (reservation.phone) {
            await (0, whatsappService_1.sendWhatsAppUpdate)(reservation.phone, `RES-${reservation._id.toString()}`, status, reservation.name);
        }
        res.json(reservation);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error updating reservation" });
    }
};
exports.updateReservationStatus = updateReservationStatus;
