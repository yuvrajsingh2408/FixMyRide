const Settings = require('../models/Settings');
const { successResponse } = require('../utils/apiResponse');

const getSettings = async (req, res, next) => {
  try {
    const settings = await Settings.find();
    return successResponse(res, 'Settings retrieved.', settings);
  } catch (error) {
    next(error);
  }
};

const updateSettings = async (req, res, next) => {
  try {
    const { settingsList } = req.body;

    if (Array.isArray(settingsList)) {
      for (const item of settingsList) {
        await Settings.findOneAndUpdate(
          { key: item.key },
          { value: item.value },
          { upsert: true }
        );
      }
    }

    const updated = await Settings.find();
    return successResponse(res, 'Settings updated successfully.', updated);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSettings,
  updateSettings
};
