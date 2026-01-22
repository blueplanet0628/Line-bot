const Business = require("../model/businessType");

module.exports = {
    fetchAll: async(req, res) => {
        try {
            const businesses = await Business.find()
            res.status(201).json(businesses);
          } catch (error) {
            logger.error("error fetching businesses", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    },

    createBusiness: async(req, res) => {
        try {
            const { name, aiReviewTemplate, responseTemplates } = req.body;
            
            // Check if business type already exists
            const existingBusiness = await Business.findOne({ name });
            if (existingBusiness) {
                return res.status(409).json({ error: "Business type already exists" });
            }

            const business = new Business({
                name,
                aiReviewTemplate,
                responseTemplates: responseTemplates || {}
            });

            const savedBusiness = await business.save();
            res.status(201).json(savedBusiness);
        } catch (error) {
            console.error("Error creating business type:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    },

    createMultipleBusinesses: async(req, res) => {
        try {
            const { businesses } = req.body; // Array of business objects
            
            if (!Array.isArray(businesses)) {
                return res.status(400).json({ error: "Businesses must be an array" });
            }

            const createdBusinesses = [];
            const errors = [];

            for (const businessData of businesses) {
                try {
                    const { name, aiReviewTemplate, responseTemplates } = businessData;
                    
                    // Check if business type already exists
                    const existingBusiness = await Business.findOne({ name });
                    if (existingBusiness) {
                        errors.push({ name, error: "Business type already exists" });
                        continue;
                    }

                    const business = new Business({
                        name,
                        aiReviewTemplate,
                        responseTemplates: responseTemplates || {}
                    });

                    const savedBusiness = await business.save();
                    createdBusinesses.push(savedBusiness);
                } catch (error) {
                    errors.push({ name: businessData.name, error: error.message });
                }
            }

            res.status(201).json({
                created: createdBusinesses,
                errors: errors,
                summary: {
                    total: businesses.length,
                    created: createdBusinesses.length,
                    failed: errors.length
                }
            });
        } catch (error) {
            console.error("Error creating multiple business types:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    },

    updateBusiness: async(req, res) => {
        try {
            const { id } = req.params;
            const updateData = req.body;
            
            const updatedBusiness = await Business.findByIdAndUpdate(
                id, 
                updateData, 
                { new: true, runValidators: true }
            );
            
            if (!updatedBusiness) {
                return res.status(404).json({ error: "Business type not found" });
            }
            
            res.status(200).json(updatedBusiness);
        } catch (error) {
            console.error("Error updating business type:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    },
}