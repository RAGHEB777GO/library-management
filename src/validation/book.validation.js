import Joi from "joi";

export const bookValidation = Joi.object({
  title: Joi.string().min(2).required(),
  author: Joi.string().min(2).required(),
  publishedYear: Joi.number().integer().min(0).required(),
  availableCopies: Joi.number().integer().min(1).optional()
});
