const AiService = require('../services/aiService');
const AiChat = require('../models/AiChat');
const AiAnalysis = require('../models/AiAnalysis');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * Handle AI conversational chats
 */
const assistantChat = async (req, res, next) => {
  try {
    const { query, conversationId } = req.body;
    if (!query) {
      return errorResponse(res, 'Prompt description query is required.', [], 400);
    }

    const analysis = AiService.analyzeIssueDescription(query);

    let chat = null;
    if (conversationId) {
      chat = await AiChat.findById(conversationId);
    }

    if (!chat) {
      chat = new AiChat({
        customer: req.user._id,
        messages: []
      });
    }

    // Push User message
    chat.messages.push({ sender: 'User', text: query });

    // AI Response text
    const aiText = `Detected issue: ${analysis.detectedIssue}.\nLikely Causes: ${analysis.likelyCauses}\nSafety Steps: ${analysis.safetySteps}\nService category recommendation: ${analysis.recommendedCategory}. Estimated cost: ${analysis.predictedCostRange}. ETA: ${analysis.predictedRepairTime}.`;
    chat.messages.push({ sender: 'AI', text: aiText });

    chat.detectedIssue = analysis.detectedIssue;
    chat.predictedCostRange = analysis.predictedCostRange;
    chat.predictedRepairTime = analysis.predictedRepairTime;

    await chat.save();

    return successResponse(res, 'Assistant response processed successfully.', {
      conversationId: chat._id,
      analysis,
      reply: aiText
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get customer conversational logs history
 */
const getAssistantHistory = async (req, res, next) => {
  try {
    const history = await AiChat.find({ customer: req.user._id })
      .sort({ updatedAt: -1 });
    return successResponse(res, 'Chat history retrieved successfully.', history);
  } catch (error) {
    next(error);
  }
};

/**
 * Analyze uploaded breakdown photo visual diagnostics
 */
const analyzeImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return errorResponse(res, 'Breakdown photo file upload is required.', [], 400);
    }

    const photoUrl = req.file.cloudinaryUrl || `/uploads/${req.file.filename}`;
    const analysis = AiService.analyzeIssuePhoto(req.file.filename);

    const log = new AiAnalysis({
      customer: req.user._id,
      photoUrl,
      detectedIssue: analysis.detectedIssue,
      severity: analysis.severity,
      urgency: analysis.urgency,
      inspectionSummary: analysis.inspectionSummary
    });
    await log.save();

    return successResponse(res, 'Visual inspection diagnostics complete.', log);
  } catch (error) {
    next(error);
  }
};

/**
 * Get historical visual analysis diagnostics logs list
 */
const getAnalysisLogs = async (req, res, next) => {
  try {
    const logs = await AiAnalysis.find({ customer: req.user._id })
      .sort({ createdAt: -1 });
    return successResponse(res, 'Analysis logs retrieved successfully.', logs);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  assistantChat,
  getAssistantHistory,
  analyzeImage,
  getAnalysisLogs
};
