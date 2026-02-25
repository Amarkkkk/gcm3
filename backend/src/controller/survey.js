const Answer = require('../model/answer');

const submitSurvey = async (req, res) => {
    try{
        const {answer1, answer2, answer3} = req.body;
        if (!answer1 || !answer2 || !answer3) {
            return res.status(400).json({
                success: false,
                message: 'All answers are required'
            });
        }
         console.log('req.body:', req.body);
        const answer = await Answer.create({
           ANSWERS: {
                Q1: answer1,
                Q2: answer2,
                Q3: answer3
           }
        });    
        res.status(201).json({
            success: true,
            message: 'Survey submitted successfully',
            answer: answer
        });

    } catch (error) {
        console.error('Error submitting survey:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }

}

module.exports = {
    submitSurvey
};