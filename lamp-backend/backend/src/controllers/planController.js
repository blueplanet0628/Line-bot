// src/controllers/planController.js

const Plan = require("../model/plan");



module.exports = {

    fetchPlanDetails: async (req, res) => {
        try {
            console.log(req.body)
        } catch (error) {
            console.log("Error fetching plan details:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    },

    fetchPlans: async (req, res) => {
      try {
        const plans = await Plan.find()
        res.status(201).json(plans);
      } catch (error) {
        console.log("error fetching plans", error);
        res.status(500).json({ error: "Internal Server Error" });
      }
    },

    updatePlanDetails: async (req, res) => {
        try {
            let filter;
            let update;
            const planId = req.body.planId;
            filter = { _id: planId };
            update = {
                price: req.body.data.price,
                name: req.body.data.name
            };
            const UpdatePlanInfo = await Plan.findByIdAndUpdate(filter, update, { new: true });
            if (UpdatePlanInfo) {
                return res.status(200).json({
                    message: 'ok',
                    data: UpdatePlanInfo
                });
            }
        } catch (error) {
            console.log("Error updating user details:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    },

    deletePlan: async (req, res) => {
        try {
            const { planId } = req.body;
            await Plan.deleteOne(planId);
            res.status(200).json({ message: "Plan deleted successfully" });
        } catch (error) {
            console.log("Error deleting user:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    },

    createPlan: async (req, res) => {
      const { level, name, price, features } = req.body;
        let existingPlan;
        try {
            existingPlan = await Plan.findOne({ level })
            if (existingPlan) {
                return res.status(200).json({ message: "exist" })
            }
        } catch (err) {
            console.log(err);
        }
        try {
            const plan = new Plan({
                level,
                name,
                price,
                features
            });
            const newPlan = await plan.save();
            res.status(201).json(newPlan);
        }
        catch (error) {
            console.log("Error in createPlanController:", error);
            res.status(500).json({ message: "Error creating plan", error: error.message });
        }
    },
};