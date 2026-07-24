const CmsContent = require('../models/CmsContent');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * Retrieve CMS config settings by key name
 */
const getCmsByKey = async (req, res, next) => {
  try {
    const { key } = req.params;
    const item = await CmsContent.findOne({ key });
    if (!item) {
      return errorResponse(res, `CMS Key ${key} not found.`, [], 404);
    }
    return successResponse(res, `CMS content ${key} retrieved.`, item.value);
  } catch (error) {
    next(error);
  }
};

/**
 * Update or insert CMS configs
 */
const updateCmsByKey = async (req, res, next) => {
  try {
    const { key } = req.params;
    const { value } = req.body;

    if (value === undefined) {
      return errorResponse(res, 'Value field is required to write CMS details.', [], 400);
    }

    const item = await CmsContent.findOneAndUpdate(
      { key },
      { value },
      { new: true, upsert: true }
    );

    return successResponse(res, `CMS key ${key} updated successfully.`, item);
  } catch (error) {
    next(error);
  }
};

/**
 * Retrieve all CMS logs
 */
const getAllCms = async (req, res, next) => {
  try {
    const items = await CmsContent.find({});
    return successResponse(res, 'All CMS content retrieved.', items);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCmsByKey,
  updateCmsByKey,
  getAllCms
};
