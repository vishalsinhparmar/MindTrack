const express = require('express');
const router = express.Router();
const wellnessController = require('../controllers/wellnessController');
const authenticate = require('../middlewares/authMiddleware');
const validate = require('../utils/validationMiddleware');
const { wellnessEntrySchema, updateWellnessEntrySchema } = require('../validators/wellnessValidator');

router.post('/', authenticate, validate(wellnessEntrySchema), wellnessController.createEntry);
router.get('/', authenticate, wellnessController.getUserEntries);
router.get('/recent', authenticate, wellnessController.getUserEntriesLastNDays);
router.get('/latest', authenticate, wellnessController.getLatestEntry);
router.get('/stats', authenticate, wellnessController.getWellnessStats);
router.get('/scores', authenticate, wellnessController.getWellnessScores);
router.get('/:id', authenticate, wellnessController.getEntry);
router.put('/:id', authenticate, validate(updateWellnessEntrySchema), wellnessController.updateEntry);
router.delete('/:id', authenticate, wellnessController.deleteEntry);

module.exports = router;
