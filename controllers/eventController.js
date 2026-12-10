const Event = require("../models/Event");

// Get all events
exports.getEvents = async (req, res) => {
    try {
        const events = await Event.find();

        res.status(200).json({
            success: true,
            events
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get event details
exports.getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        res.json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create event
exports.createEvent = async (req, res) => {
    try {
        const event = await Event.create(req.body);

        res.status(201).json({
            message: "Event created successfully",
            event
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
