const Setting = require('../model/setting');
const SecuritySetting = require('../model/security');
const DataSetting = require('../model/data');
const DataBackup = require('../model/backup');
const NoticeSetting = require('../model/noticeSetting');
const ApiKey = require('../model/apiKey');
const ApiLimit = require('../model/apiLimit');

module.exports = {
    getGeneralSetting: async(req, res) => {
        try {
            const getGeneralSettings = await Setting.find()
            res.status(201).json(getGeneralSettings)
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    },
    updateGeneralSetting: async(req, res) => {
        try {

            let filter;
            let update;
            const Id = req.body._id;
            filter = { _id: Id };
            update = req.body.data;
            const updatedGeneralSetting = await Setting.findByIdAndUpdate(filter, update, { new: true });
            if (updatedGeneralSetting) {
                return res.status(200).json({
                    message: 'ok',
                    data: updatedGeneralSetting
                });
            }

        } catch (error) {
            console.log("Error updating user details:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    },
    getSecuritySetting: async(req, res) => {
        try {
            const securitySettings = await SecuritySetting.find()
            res.status(201).json(securitySettings)
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    },
    updateSecuritySetting: async(req, res) => {
        try {
            let filter;
            let update;
            const Id = req.body._id;
            filter = { _id: Id};
            update = req.body.data;
            const updatedSecuritySetting = await SecuritySetting.findByIdAndUpdate(filter, update, { new: true });
            if (updatedSecuritySetting) {
                return res.status(200).json({
                    message: 'ok',
                    data: updatedSecuritySetting
                });
            }
        } catch (error) {
            console.log("Error updating user details:", error);
            res.status(500).json({ error: "Internal Server Error"});
        }
    },
    getDataSetting: async(req, res) => {
        try {
            const DataSettings = await DataSetting.find()
            res.status(201).json(DataSettings)
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    },
    updateDataSetting: async(req, res) => {
        try {
            let filter;
            let update;
            const Id = req.body._id;
            filter = { _id: Id};
            update = req.body.data;
            const updatedDataSetting = await DataSetting.findByIdAndUpdate(filter, update, { new: true });
            if (updatedDataSetting) {
                return res.status(200).json({
                    message: 'ok',
                    data: updatedDataSetting
                });
            }
        } catch (error) {
            console.log("Error updating user details:", error);
            res.status(500).json({ error: "Internal Server Error"});
        }
    },
    getDataBackup: async(req, res) => {
        try {
            const dataBackupList = await DataBackup.find()
            res.status(201).json(dataBackupList);
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error"});
        }
    },
    updateDataBackup: async(req, res) => {
        try {
            let filter;
            let update;
            const Id = req.body._id;
            filter = { _id: Id};
            update = req.body.data;
            const updatedDataBackup = await DataBackup.findByIdAndUpdate(filter, update, { new: true });
            if (updatedDataBackup) {
                return res.status(200).json({
                    message: 'ok',
                    data: updatedDataBackup
                });
            }
        } catch (error) {
            console.log("Error updating user details:", error);
            res.status(500).json({ error: "Internal Server Error"});
        }
    },
    getNoticeSetting: async(req, res) => {
        try {
            const noticeSettings = await NoticeSetting.find();
            res.status(201).json(noticeSettings);
        } catch (error) {
            console.log("Error updating user details:", error);
            res.status(500).json({ error: "Internal Server Error"});
        }
    },
    updateNoticeSetting: async(req, res) => {
        try {
            let filter;
            let update;
            const Id = req.body._id;
            filter = { _id: Id};
            update = req.body.data;
            const updatedNoticeSetting = await NoticeSetting.findByIdAndUpdate(filter, update, { new: true });
            if (updatedNoticeSetting) {
                return res.status(200).json({
                    message: 'ok',
                    data: updatedNoticeSetting
                });
            }
        } catch (error) {
            console.log("Error updating user details:", error);
            res.status(500).json({ error: "Internal Server Error"});
        }
    },
    getApiKeys: async(req, res) => {
        try {
           const apiKeys = await ApiKey.find();
           res.status(201).json(apiKeys);
        } catch (error) {
            console.log("Error updating user details:", error);
            res.status(500).json({ error: "Internal Server Error"});
        }
    },
    getApiLimit: async(req, res) => {
        try {
            const apiLimit = await ApiLimit.find();
            res.status(201).json(apiLimit);
        } catch (error) {
            console.log("Error updating user details:", error);
            res.status(500).json({ error: "Internal Server Error"});
        }
    },
    updateApiLimit: async(req, res) => {
        try {
            let filter;
            let update;
            const Id = req.body._id;
            filter = { _id: Id};
            update = req.body.data;
            const updatedApiLimits = await ApiLimit.findByIdAndUpdate(filter, update, { new: true });
            if (updatedApiLimits) {
                return res.status(200).json({
                    message: 'ok',
                    data: updatedApiLimits
                });
            }
        } catch (error) {
            console.log("Error updating user details:", error);
            res.status(500).json({ error: "Internal Server Error"});
        }
    }
};