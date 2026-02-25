const {body, validationResult} = require('express-validator');

const submitSurveyValidator = [
    body('answer1')
    .notEmpty().withMessage('answer1 is required')
    .isIn(['1', '2', '3', '4', '5']).withMessage('answer1 must be a number between 1 and 5'),

    body('answer2')
    .notEmpty().withMessage('answer2 is required')
    .isIn(['1', '2', '3', '4', '5']).withMessage('answer2 must be a number between 1 and 5'),

    body('answer3')
    .notEmpty().withMessage('answer3 is required')
    .isIn(['1', '2', '3', '4', '5']).withMessage('answer3 must be a number between 1 and 5'),
];

module.exports = {
    submitSurveyValidator 
};