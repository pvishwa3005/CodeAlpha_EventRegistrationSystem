const Registration = require("../models/Registration");
const Event = require("../models/Event");

// Register for an event
exports.registerEvent = async (req, res) => {
    try {
        const { eventId } = req.body;

        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        if (new Date(event.date) <= new Date()) {
            return res.status(400).json({
                message: "Event registration is closed"
            });
        }

        if (event.registeredCount >= event.capacity) {
            return res.status(400).json({
                message: "Event is full"
            });
        }

        let registration = await Registration.findOne({
            user: req.user.id,
            event: eventId
        });

        if (registration?.status === "registered") {
            return res.status(400).json({
                message: "Already registered"
            });
        }

        if (registration) {
            registration.status = "registered";
            await registration.save();
        } else {
            registration = await Registration.create({
                user: req.user.id,
                event: eventId
            });
        }

        event.registeredCount += 1;
        await event.save();

        res.status(201).json({
            message: "Registration successful",
            registration
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// View user's registrations
exports.getMyRegistrations = async (req, res) => {
    try {
        const registrations = await Registration.find({
            user: req.user.id,
            status: "registered"
        }).populate("event");

        res.json(registrations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Cancel registration
exports.cancelRegistration = async (req, res) => {
    try {
        const registration = await Registration.findOne({
            _id: req.params.id,
            user: req.user.id,
            status: "registered"
        });

        if (!registration) {
            return res.status(404).json({
                message: "Registration not found"
            });
        }

        registration.status = "cancelled";
        await registration.save();

        await Event.findByIdAndUpdate(
            registration.event,
            { $inc: { registeredCount: -1 } }
        );

        res.json({
            message: "Registration cancelled successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
