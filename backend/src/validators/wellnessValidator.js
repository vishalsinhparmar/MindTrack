const Joi = require('joi');

const wellnessEntrySchema = Joi.object({
  mood: Joi.number()
    .integer()
    .min(1)
    .max(10)
    .required()
    .messages({
      'number.base': 'Mood must be a number',
      'number.min': 'Mood must be at least 1',
      'number.max': 'Mood cannot be more than 10',
      'any.required': 'Mood is required'
    }),
  stressLevel: Joi.number()
    .integer()
    .min(1)
    .max(10)
    .required()
    .messages({
      'number.base': 'Stress level must be a number',
      'number.min': 'Stress level must be at least 1',
      'number.max': 'Stress level cannot be more than 10',
      'any.required': 'Stress level is required'
    }),
  sleepHours: Joi.number()
    .min(0)
    .max(24)
    .required()
    .messages({
      'number.base': 'Sleep hours must be a number',
      'number.min': 'Sleep hours cannot be negative',
      'number.max': 'Sleep hours cannot be more than 24',
      'any.required': 'Sleep hours is required'
    }),
  studyHours: Joi.number()
    .min(0)
    .max(24)
    .required()
    .messages({
      'number.base': 'Study hours must be a number',
      'number.min': 'Study hours cannot be negative',
      'number.max': 'Study hours cannot be more than 24',
      'any.required': 'Study hours is required'
    }),
  journal: Joi.string()
    .trim()
    .min(1)
    .max(2000)
    .required()
    .messages({
      'string.empty': 'Journal entry is required',
      'string.min': 'Journal entry cannot be empty',
      'string.max': 'Journal entry cannot be more than 2000 characters'
    })
});

const updateWellnessEntrySchema = Joi.object({
  mood: Joi.number()
    .integer()
    .min(1)
    .max(10)
    .optional(),
  stressLevel: Joi.number()
    .integer()
    .min(1)
    .max(10)
    .optional(),
  sleepHours: Joi.number()
    .min(0)
    .max(24)
    .optional(),
  studyHours: Joi.number()
    .min(0)
    .max(24)
    .optional(),
  journal: Joi.string()
    .trim()
    .min(1)
    .max(2000)
    .optional()
}).min(1);

module.exports = {
  wellnessEntrySchema,
  updateWellnessEntrySchema
};
