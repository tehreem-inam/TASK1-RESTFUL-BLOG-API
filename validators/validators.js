import Joi from 'joi';

export const validateRegister = (data) => {
    const schema = Joi.object({
        name: Joi.string().min(3).max(30).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required(),
    });
    return schema.validate(data);
};

export const validateLogin = (data) => {
    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required(),
    });
    return schema.validate(data);
};


export const validateCreatePost = (data) => {
    const schema = Joi.object({
        title: Joi.string().min(3).max(100).required(),
        content: Joi.string().min(10).required(),
        author: Joi.string().required(),
    });
    return schema.validate(data);
};

export const validateUpdatePost = (data) => {
    const schema = Joi.object({
        title: Joi.string().min(3).max(100),
        content: Joi.string().min(10),
        author: Joi.string(),
    }).or("title", "content", "author"); // At least one field is required for update
    return schema.validate(data);
};