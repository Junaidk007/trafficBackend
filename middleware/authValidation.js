const Joi = require('joi');

const signupValidation = (req, res, next) => {
    // Validate register request body
    const schema = Joi.object({
        name: Joi.string().min(3).max(100).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(6).max(100).required(),
        vehicleNumber: Joi.string().max(20).optional().allow(''),
        department: Joi.string().max(100).optional().allow('')
    });
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400)
            .json({ message: "Bad request", error });
    }
    next();
}

const loginValidation = (req, res, next) => {
    // Validate login request body
    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(6).max(100).required()
    });
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400)
            .json({ message: "Bad request", error });
    }
    next();
}

module.exports = { signupValidation, loginValidation };
