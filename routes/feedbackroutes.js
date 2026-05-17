 const express = require('express');
const router = express.Router();
const { getAllFeedbacks, getFeedback, createFeedback, updateFeedback, deleteFeedback } = require('../controllers/feedbackController');
const { feedbackValidation } = require('../middleware/feedbackValidation');
const auth = require('../middleware/auth');

router.get('/', getAllFeedbacks);
router.get('/:id', getFeedback);
router.post('/', auth, feedbackValidation, createFeedback);
router.put('/:id', feedbackValidation, updateFeedback);
router.delete('/:id', deleteFeedback);

module.exports = router;