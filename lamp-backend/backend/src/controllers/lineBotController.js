const LineBotInteraction = require("../model/lineBotInteraction");
const LineBotMessageTemplate = require("../model/lineBotMessageTemplate");
const LineNoticeSetting = require("../model/lineNoticeSetting");
const SurveyUI = require("../model/surveyUI");
const LineBotId = require("../model/lineBotSetting");
const axios = require("axios");

module.exports = {
    // Fetch bot info from LINE API
    getBotInfo: async (req, res) => {
        try {
            const { channelToken } = req.body;
            
            if (!channelToken) {
                return res.status(400).json({
                    success: false,
                    message: 'Channel token is required'
                });
            }

            const response = await axios.get('https://api.line.me/v2/bot/info', {
                headers: {
                    'Authorization': `Bearer ${channelToken}`
                }
            });

            res.status(200).json({
                success: true,
                data: response.data
            });
        } catch (error) {
            console.error('Error fetching bot info from LINE API:', error.response?.data || error.message);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch bot info from LINE API',
                error: error.response?.data || error.message
            });
        }
    },

    fetchAllQuestions: async (req, res) => {
        try {
            res.status(200).json({
                success: true,
                message: 'Fetch all questions endpoint',
                data: []
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Failed to fetch questions',
                error: error.message
            });
        }
    },

    // Get LINE notification settings for a user
    getLineNotificationSettings: async (req, res) => {
        try {
            const userId = req.user._id; // Use _id from the user object
            
            let settings = await LineNoticeSetting.findOne({ userId });
            
            if (!settings) {
                // Create default settings if none exist
                settings = new LineNoticeSetting({
                    userId,
                    afterTime: 1,
                    reserveTime: 1,
                    regularTime: "1",
                    testAccount: ""
                });
                await settings.save();
            }
            
            res.status(200).json({
                success: true,
                data: settings
            });
        } catch (error) {
            console.error('Error fetching LINE notification settings:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch LINE notification settings',
                error: error.message
            });
        }
    },

    // Create or update LINE notification settings
    saveLineNotificationSettings: async (req, res) => {
        try {
            const userId = req.user._id; // Use _id from the user object
            const { afterTime, reserveTime, regularTime, testAccount } = req.body;
            console.log("Received settings:", req.body);
            // Validate required fields
            if (!afterTime || !reserveTime || !regularTime) {
                return res.status(400).json({
                    success: false,
                    message: 'Missing required fields: afterTime, reserveTime, regularTime'
                });
            }
            
            // Find existing settings or create new ones
            let settings = await LineNoticeSetting.findOne({ userId });
            
            if (settings) {
                // Update existing settings
                settings.afterTime = afterTime;
                settings.reserveTime = reserveTime;
                settings.regularTime = regularTime;
                settings.testAccount = testAccount || "";
            } else {
                // Create new settings
                settings = new LineNoticeSetting({
                    userId,
                    afterTime,
                    reserveTime,
                    regularTime,
                    testAccount: testAccount || ""
                });
            }
            
            await settings.save();
            
            res.status(200).json({
                success: true,
                message: 'LINE notification settings saved successfully',
                data: settings
            });
        } catch (error) {
            console.error('Error saving LINE notification settings:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to save LINE notification settings',
                error: error.message
            });
        }
    },

    // Send test notification
    sendTestNotification: async (req, res) => {
        try {
            const { testAccount } = req.body;
            
            if (!testAccount) {
                return res.status(400).json({
                    success: false,
                    message: 'Test account email is required'
                });
            }
            
            // Here you would implement the actual LINE notification sending logic
            // For now, we'll just return a success response
            // TODO: Integrate with LINE Bot API to send actual test message
            
            res.status(200).json({
                success: true,
                message: 'Test notification sent successfully',
                data: { testAccount }
            });
        } catch (error) {
            console.error('Error sending test notification:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to send test notification',
                error: error.message
            });
        }
    },

    // Get survey UI settings for a user
    getSurveyUISettings: async (req, res) => {
        try {
            // Ensure user is authenticated
            if (!req.user || !req.user._id) {
                return res.status(401).json({
                    success: false,
                    message: 'User not authenticated'
                });
            }

            const userId = req.user._id;
            console.log('Fetching survey UI settings for userId:', userId);
            
            let settings = await SurveyUI.findOne({ userId });
            
            if (!settings) {
                // Create default settings if none exist
                settings = new SurveyUI({
                    userId,
                    headerColor: '#E6E6E6',
                    font: '12px',
                    gap: 24,
                    buttonStyle: '4px'
                });
                await settings.save();
                console.log('Created default survey UI settings for userId:', userId);
            }
            
            res.status(200).json({
                success: true,
                data: settings
            });
        } catch (error) {
            console.error('Error fetching survey UI settings:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch survey UI settings',
                error: error.message
            });
        }
    },

    // Save survey UI settings
    saveSurveyUISettings: async (req, res) => {
        try {
            // Ensure user is authenticated
            if (!req.user || !req.user._id) {
                return res.status(401).json({
                    success: false,
                    message: 'User not authenticated'
                });
            }

            const userId = req.user._id;
            const { headerColor, font, gap, buttonStyle } = req.body;
            console.log("Received survey UI settings for userId:", userId, req.body);
            
            // Find existing settings or create new ones
            let settings = await SurveyUI.findOne({ userId });
            
            if (settings) {
                // Update existing settings
                settings.headerColor = headerColor || settings.headerColor;
                settings.font = font || settings.font;
                settings.gap = gap || settings.gap;
                settings.buttonStyle = buttonStyle || settings.buttonStyle;
            } else {
                // Create new settings
                settings = new SurveyUI({
                    userId,
                    headerColor: headerColor || '#E6E6E6',
                    font: font || '12px',
                    gap: gap || 24,
                    buttonStyle: buttonStyle || '4px'
                });
            }
            
            await settings.save();
            console.log('Survey UI settings saved for userId:', userId);
            
            res.status(200).json({
                success: true,
                message: 'Survey UI settings saved successfully',
                data: settings
            });
        } catch (error) {
            console.error('Error saving survey UI settings:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to save survey UI settings',
                error: error.message
            });
        }
    },

    // Get Line Bot Id for a user and survey
    getLineBotId: async (req, res) => {
        try {
            // Ensure user is authenticated
            if (!req.user || !req.user._id) {
                return res.status(401).json({
                    success: false,
                    message: 'User not authenticated'
                });
            }

            const userId = req.user._id;
            const { surveyId } = req.query; // Get surveyId from query parameters
            console.log('Fetching Line Bot Id for userId:', userId, 'surveyId:', surveyId);
            
            if (!surveyId) {
                return res.status(400).json({
                    success: false,
                    message: 'Survey ID is required'
                });
            }
            
            // Find settings by userId and surveyId combination
            let settings = await LineBotId.findOne({ userId, surveyId });
            
            if (!settings) {
                // Create default settings if none exist for this survey
                settings = new LineBotId({
                    userId,
                    surveyId,
                    lineBotId: '@123456',
                    channelToken: null,
                    webhookUrl: null,
                    accessUserId: null,
                    storeId: null // Will be set when saving
                });
                await settings.save();
                console.log('Created default Line Bot Id for userId:', userId, 'surveyId:', surveyId);
            }
            
            res.status(200).json({
                success: true,
                data: {
                    ...settings.toObject(),
                    selectedSurvey: settings.surveyId
                }
            });
        } catch (error) {
            console.error('Error fetching Line Bot Id:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch Line Bot Id',
                error: error.message
            });
        }
    },

    // Save Line Bot Id
    saveLineBotId: async (req, res) => {
        try {
            // Ensure user is authenticated
            if (!req.user || !req.user._id) {
                return res.status(401).json({
                    success: false,
                    message: 'User not authenticated'
                });
            }

            const userId = req.user._id;
            const { lineBotId, storeId, channelToken, webhookUrl, accessUserId, selectedSurvey } = req.body;
            console.log("Received Line Bot Id for userId:", userId, "surveyId:", selectedSurvey, req.body);
            
            if (!selectedSurvey) {
                return res.status(400).json({
                    success: false,
                    message: 'Survey ID is required'
                });
            }
            
            // Find existing settings by userId and surveyId combination
            let settings = await LineBotId.findOne({ userId, surveyId: selectedSurvey });
            
            if (settings) {
                // Update existing settings
                settings.lineBotId = lineBotId || settings.lineBotId;
                settings.storeId = storeId || settings.storeId;
                settings.webhookUrl = webhookUrl || settings.webhookUrl;
                settings.channelToken = channelToken || settings.channelToken;
                settings.accessUserId = accessUserId || settings.accessUserId; // Save bot info from LINE API
                settings.surveyId = selectedSurvey; // Ensure surveyId is set
            } else {
                // Create new settings for this survey
                settings = new LineBotId({
                    userId,
                    surveyId: selectedSurvey,
                    lineBotId: lineBotId || '@123456',
                    storeId: storeId,
                    webhookUrl: webhookUrl,
                    channelToken: channelToken,
                    accessUserId: accessUserId // Save bot info from LINE API
                });
            }
            
            await settings.save();
            console.log('Line Bot Id saved for userId:', userId, 'surveyId:', selectedSurvey);
            
            res.status(200).json({
                success: true,
                message: 'Line Bot Id saved successfully',
                data: settings
            });
        } catch (error) {
            console.error('Error saving Line Bot Id:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to save Line Bot Id',
                error: error.message
            });
        }
    }
}