const express = require('express');
const router = express.Router();

const {submitSurveyValidator} = require('../middleware/validator');
const {submitSurvey} = require('../controller/survey');

router.route('/submit')
    .post(submitSurveyValidator, submitSurvey);

module.exports = router;