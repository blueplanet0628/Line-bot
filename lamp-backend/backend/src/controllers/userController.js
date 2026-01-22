// src/controllers/userController.js

const User = require("../model/user");
const Permission = require("../model/permission");
const Business = require("../model/businessType");
const Store = require("../model/store");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const ejs = require('ejs');
const nodemailer = require('nodemailer');
const crypto = require('crypto');
const path = require('path');
const config = require("../config/authConfig");
const ROLES = require('../config/roles');

const { default: mongoose } = require("mongoose");


let transporter = nodemailer.createTransport({
    host: 'smtp.hostinger.com', // Replace with your SMTP server
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
        user: 'genki@techmanager.io',
        pass: '12345!@#$%qwertQWERT'
    }
});

module.exports = {
    // 1. Fetch User Details
    fetchUserDetails: async (req, res) => {
        try {
            const userId = req.params.userId;
            const user = await User.findById(userId);
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            return res.status(200).json(user);
        } catch (error) {
            console.log("Error fetching user details:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    },

    // 2. Update User Details
    updateUserDetails : async (req, res) => {
        try {
            const userId = req.params.userId;  // Get userId from URL parameter
            const updateData = req.body;
            const curData = await User.findById(userId);
    
            const updatedUser = await User.findByIdAndUpdate(userId, updateData, {new : true})

            if (!updatedUser) {
                return res.status(404).json({ message: "User not found" });
            }
    
            return res.status(200).json(updatedUser);
        } catch (error) {
            console.log("Error updating user:", error);
            return res.status(500).json({ message: "Internal server error" });
        }
    },

    // 4. Delete User (optional)
    deleteUser: async (req, res) => {
        try {
            const userId = req.params.userId;
            await User.deleteOne({_id: userId});
            res.status(200).json({ message: "User deleted successfully" });
        } catch (error) {
            console.log("Error deleting user:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    },

    createUser: async (req, res) => {
        const { fullName, email, password, zipcode: phone } = req.body;
        console.log("req.body", req.body)
        let existingUser;
        try {
            existingUser = await User.findOne({ email })
            if (existingUser) {
                return res.status(200).json({ message: "exist" })
            }
        } catch (err) {
            console.log(err);
        }
        try {
            const hashedPassword = bcrypt.hashSync(password);
            console.log("====", hashedPassword)
            const user = new User({
                fullName,
                email,
                password: hashedPassword,
                updatedDate: new Date(),
                phone
            });
            const newUser = await user.save();
            res.status(201).json(newUser);
        }
        catch (error) {
            console.log("Error in createUserController:", error);
            res.status(500).json({ message: "Error creating user", error: error.message });
        }
    },

    signIn: async (req, res) => {
        const { email, password } = req.body;
        let existingUser;
        try {
            existingUser = await User.findOne({ email })
        } catch (err) {
            console.log(err);
        }
        if (!existingUser) {
            return res.status(200).json({ message: "nofound" })
        }
        if (existingUser.mailVerified == false) {
            const data = await User.findByIdAndDelete(existingUser._id);
            return res.status(200).json({ message: "nofound" })
        } else {
            const isPasswordCorrect = bcrypt.compareSync(password, existingUser.password);
            if (!isPasswordCorrect) {
                return res.status(200).json({
                    message: "incorrectPassword",
                    accessToken: null,
                });
            }
            var token = jwt.sign({ id: existingUser._id, role:existingUser.role }, config.secret, {
                expiresIn: 86400 // 24 hours
            });


            let filter;
            let update;
            filter = { _id: existingUser._id };
            update = {
                token
            };
            const UpdateUserInfo = await User.findByIdAndUpdate(filter, update);
            if (UpdateUserInfo) {

                return res.status(200).json({
                    user: existingUser,
                    accessToken: token
                });
            } else {
                return res.status(500).json('server error');
            }
        }
    },

    forgotPassword: async (req, res) => {
        try {
            const { email } = req.body;
            const userData = await User.findOne({ email })
            if (!userData) {
                return res.status(200).json({ message: 'noUser' });
            }
            function generateHexObjectId() {
                return crypto.randomBytes(12).toString('hex'); // 12 bytes * 2 hex chars/byte = 24 characters
            }
            const secretKey = generateHexObjectId();
            let filter;
            let update;
            filter = { _id: userData._id };
            update = {
                recoveryPasscode: secretKey
            };
            const UpdateUserInfo = await User.findByIdAndUpdate(filter, update);

            if (UpdateUserInfo) {

                const recoverylink = `http://${process.env.NODE_ENV_SITE_DOMAIN}/reset-password/?userid=${UpdateUserInfo?._id}&secret=${secretKey}`;

                // let mailOptions = {
                //     from: '"LocalBuzz" <noreply@localbuzz.io>',
                //     to: mail,
                //     subject: 'Password recovery',
                //     text: 'Password recovery',
                //     html: `<div>If you want to reset your password, click the <a href=${recoverylink}>link.</a> Follow the instructions to reset your password and gain access to your account.</div>` // html body
                // };


                // transporter.sendMail(mailOptions, (error, info) => {
                //     if (error) {
                //         return console.log(error);
                //     }
                //     console.log('Message sent: %s', info.messageId);
                //     res.status(200).json({ message: "success" })
                // });
                console.log("=======", recoverylink)


                res.status(200).json({ message: "success" })
            }
        } catch (error) {
            if (error.message === 'User not found') {
                res.status(404).json({ error: error.message });
            } else {
                console.log('Error in checkVerificationStatus controller:', error);
                res.status(500).json({ error: 'Server error', details: error.message });
            }
        }
    },
    confirmForgetLink: async (req, res) => {
        const { _id, secret } = req.body;
        let data;
        try {
            data = await User.findOne({ _id })
        } catch (err) {
            res.status(500).json({ err: "Internal Server Error" });
        }
        console.log(data, 'data')
        if (data.recoveryPasscode == secret) {
            return res.status(200).json({ message: "success" })
        } else {
            return res.status(200).json({ message: "incorrect" })
        }
    },

    upgradePassword: async (req, res) => {
        const { _id, password } = req.body;
        const hashedPassword = bcrypt.hashSync(password);
        try {
            data = await User.findOne({ _id });
        } catch (err) {
            res.status(500).json({ err: "Internal Server Error" });
        }
        if (data) {
            let filter;
            let update;
            filter = { _id: data._id };
            update = {
                password: hashedPassword
            };
            const UpdateUserInfo = await User.findByIdAndUpdate(filter, update);
            return res.status(201).json({ UpdateUserInfo })
        }
    },

    createUserByAdmin: async (req, res) => {
        const { companyName, userName, email, phone, storeCount, planId, status = '' } = req.body;
        console.log("createUserByAdmin - Request body:", req.body);
        const password = 'Ui7XCSkb'
        
        // Convert storeCount to number
        const numStoreCount = parseInt(storeCount);
        if (isNaN(numStoreCount) || numStoreCount <= 0) {
            return res.status(400).json({ message: "Invalid store count" });
        }
        
        let existingUser;
        try {
            existingUser = await User.findOne({ email })
            if (existingUser) {
                console.log("User already exists with email:", email);
                return res.status(409).json({ message: "exist" })
            }
        } catch (err) {
            console.log("Error checking existing user:", err);
        }
        
        try {
            console.log("Starting account creation process...");
            const hashedPassword = bcrypt.hashSync(password);
            
            // Create business types and stores first
            const createdStores = [];
            const createdBusinessTypes = [];
            const timestamp = Date.now();
            
            console.log(`Creating ${numStoreCount} business types and stores...`);
            
            for (let i = 0; i < numStoreCount; i++) {
                console.log(`Creating business type and store ${i + 1}/${numStoreCount}`);
                
                // Create business type
                const businessTypeName = `${companyName} Business Type ${i + 1}`;
                const businessType = new Business({
                    name: businessTypeName,
                    aiReviewTemplate: `Thank you for choosing ${companyName}! We appreciate your feedback.`,
                    responseTemplates: {
                        positive: "Thank you for your positive feedback!",
                        negative: "We apologize for the inconvenience. Please contact us to resolve any issues.",
                        neutral: "Thank you for your feedback. We're always working to improve our services."
                    }
                });
                
                const savedBusinessType = await businessType.save();
                console.log(`Created business type: ${savedBusinessType._id}`);
                createdBusinessTypes.push(savedBusinessType);
                
                // Create store
                const store = new Store({
                    name: `${companyName} Store ${i + 1}`,
                    address: `Address for ${companyName} Store ${i + 1}`,
                    phone: phone || "N/A",
                    businessType: savedBusinessType._id,
                    workingDays: {
                        monday: { open: "09:00", close: "18:00" },
                        tuesday: { open: "09:00", close: "18:00" },
                        wednesday: { open: "09:00", close: "18:00" },
                        thursday: { open: "09:00", close: "18:00" },
                        friday: { open: "09:00", close: "18:00" },  
                        saturday: { open: "10:00", close: "16:00" },
                        sunday: { open: "10:00", close: "16:00" },
                        holiday: []
                    },
                    specialDays: {
                        monday: { open: "09:00", close: "18:00" },
                        tuesday: { open: "09:00", close: "18:00" },
                        wednesday: { open: "09:00", close: "18:00" },
                        thursday: { open: "09:00", close: "18:00" },
                        friday: { open: "09:00", close: "18:00" },
                        saturday: { open: "10:00", close: "16:00" },
                        sunday: { open: "10:00", close: "16:00" },
                        holiday: []
                    },
                    restDays: {
                        monday: [],
                        tuesday: [],
                        wednesday: [],
                        thursday: [],
                        friday: [],
                        saturday: [],
                        sunday: []
                    },
                    holidayAsRestDay: false
                });
                
                try {
                    const savedStore = await store.save();
                    console.log(`Created store: ${savedStore._id}`);
                    createdStores.push(savedStore);
                } catch (storeError) {
                    console.error(`Error creating store ${i + 1}:`, storeError);
                    
                    // If it's a unique constraint error, try with a unique googleBusinessId
                    if (storeError.code === 11000 && storeError.keyPattern?.googleBusinessId) {
                        console.log(`Retrying store creation with unique googleBusinessId...`);
                        store.googleBusinessId = `temp_${timestamp}_${i}_${Math.random().toString(36).substr(2, 9)}`;
                        
                        try {
                            const savedStore = await store.save();
                            console.log(`Created store with unique ID: ${savedStore._id}`);
                            createdStores.push(savedStore);
                        } catch (retryError) {
                            console.error(`Failed to create store even with unique ID:`, retryError);
                            throw retryError;
                        }
                    } else {
                        throw storeError;
                    }
                }
            }
            
            console.log("Creating user account...");
            
            // Create user with store references
            const user = new User({
                userName,
                companyName,
                email,
                password: hashedPassword,
                updatedDate: new Date(),
                phone,
                storeCount: numStoreCount,
                planId: new mongoose.Types.ObjectId(planId),
                status,
                stores: createdStores.map(store => store._id) // Store the store IDs in the user's stores array
            });
            
            const newUser = await user.save();
            console.log(`Created user: ${newUser._id}`);
            
            // Update stores with the user ID
            console.log("Updating stores with user ID...");
            await Promise.all(createdStores.map(store => 
                Store.findByIdAndUpdate(store._id, { userId: newUser._id })
            ));
            
            console.log("Account creation completed successfully!");
            
            res.status(201).json({
                ...newUser.toObject(), // Maintain backward compatibility
                createdBusinessTypes: createdBusinessTypes.length,
                createdStores: createdStores.length,
                message: "success" // Add success message for frontend compatibility
            });
        }
        catch (error) {
            console.error("Error in createUserByAdmin:", error);
            res.status(500).json({ message: "Error creating user", error: error.message });
        }
    },

    getUsersByAdmin: async (req, res) => {
        try {
            const { planId, name, status } = req.query;
            let filter = {};

            if (planId) {
                filter.planId = new mongoose.Types.ObjectId(planId);
            }
            if (name) {
                filter.$or = [
                    { companyName: { $regex: name, $options: 'i' } },
                    { userName: { $regex: name, $options: 'i' } }
                ];
            }
            if (status) {
                filter.status = status;
            }


            const users = await User.find(filter).populate({
                path: "planId",
                model: "Plan",
            })
            .lean();
            res.status(200).json(users);
        } catch (error) {
            console.error("Error in getUsersByAdmin:", error);
            res.status(500).json({ message: "Error retrieving users", error: error.message });
        }
    },

    getUserStats: async(req, res) => {
        try {
            const currentDate = new Date();
            const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(currentDate.getDate() - 7);

            // All users except admin
            const nonAdminUsers = await User.countDocuments({role: {$ne: "admin"}});

            // New users who signed up this month
            const newUsersThisMonth = await User.countDocuments({ createdAt: {$gte: startOfMonth }});

            //Active users (logged in within the last 7 days)
            const activeUsers = await User.countDocuments({ lastActiveAt: {$gte: sevenDaysAgo}});

            res.json({
                nonAdminUsers,
                newUsersThisMonth,
                activeUsers
            });
        } catch (error) {
            console.error("Error in getUserStats:", error);
            res.status(500).json({message: "Error fetching User Stats", error: error.message})
        }
    },

    getMe: async(req, res) => {
        try {
            console.log("req.user.id", req.user.id)
            const user = await User.findById(req.user.id).select("-password");
            if (!user) {
                return res.status(404).json({message: "User not found"});
            }

            //Fetch permissions separately
            const permissions = await Permission.findOne({ userId: user._id });

            res.json({
                user, 
                permissions
            });

        } catch (error) {
            console.error("Error in /api/auth/me", error);
            res.status(500).json({message: "Server error"});
        }
    },

    getSubAccounts: async(req, res) => {
        try {
            const subAccounts = await User.find({createdBy: req.query.userId});

            const subAccountsWithPermissions = await Promise.all(subAccounts.map(async (sub) => {
                const permissions = await Permission.findOne({userId: sub._id});
                return { ...sub.toObject(), permissions }
            }));
            res.status(200).json(subAccountsWithPermissions);

        } catch (error) {
            console.error("Error in /getSubAccounts", error);
            res.status(500).json({message: "Server error"});
        }
    },

    createSubAccount: async(req, res) => {
        try {
            const { name, email, roleName, permissions } = req.body.data;
            const adminId = req.user.id;
            
            // Check if email already exists
            let existingUser;
            try {
                existingUser = await User.findOne({ email });
                if (existingUser) {
                    console.log("User already exists with email:", email);
                    return res.status(409).json({ message: "exist" });
                }
            } catch (err) {
                console.log("Error checking existing user:", err);
                return res.status(500).json({ message: "Error checking existing user" });
            }
            
            // 1️⃣ Create subaccount user
            const password = '123456789'
            const hashedPassword = bcrypt.hashSync(password);
            const newSubAccount = new User({
                userName: name,
                email: email,
                role: "customer",
                roleName: roleName,
                createdBy: adminId,
                password: hashedPassword
            });
            console.log("newSubAccount + ", req.body)
            await newSubAccount.save();

            // 2️⃣ Assign permissions
            const newPermissions = new Permission({
                userId: newSubAccount._id,
                ...permissions
            })

            await newPermissions.save();

            res.status(201).json({ message: "Subaccount created successfully", subaccount: newSubAccount });

        } catch (error) {
            console.error("Error in /createSubAccount", error);
            res.status(500).json({message: "Server error"});
        }
    },

    getSubAccountById: async(req, res) => {
        try {
            console.log("Getting sub-account by ID:", req.params.id);
            const subAccount = await User.findById(req.params.id);
            console.log("Found sub-account:", subAccount);
            
            if (!subAccount) {
                return res.status(404).json({ message: "Subaccount not found" });
            }

            const permissions = await Permission.findOne({ userId: subAccount._id });
            console.log("Found permissions:", permissions);
            const subAccountWithPermissions = { ...subAccount.toObject(), permissions };
            console.log("Returning sub-account with permissions:", subAccountWithPermissions);
            
            res.status(200).json(subAccountWithPermissions);

        } catch (error) {
            console.error("Error in /getSubAccountById", error);
            res.status(500).json({message: "Server error"});
        }
    },

    updateSubAccount: async(req, res) => {
        try {
            const { name, email, roleName, permissions } = req.body.data;
            const subAccountId = req.params.id;
            
            // 1️⃣ Update subaccount user
            const updatedSubAccount = await User.findByIdAndUpdate(
                subAccountId,
                {
                    userName: name,
                    email: email,
                    roleName: roleName
                },
                { new: true }
            );

            if (!updatedSubAccount) {
                return res.status(404).json({ message: "Subaccount not found" });
            }

            // 2️⃣ Update permissions
            await Permission.findOneAndUpdate(
                { userId: subAccountId },
                { ...permissions },
                { new: true, upsert: true }
            );

            res.status(200).json({ 
                message: "Subaccount updated successfully", 
                subaccount: updatedSubAccount 
            });

        } catch (error) {
            console.error("Error in /updateSubAccount", error);
            res.status(500).json({message: "Server error"});
        }
    },

    deleteSubAccount: async(req, res) => {
        try {
            const subAccountId = req.params.id;
            
            // 1️⃣ Delete permissions first
            await Permission.findOneAndDelete({ userId: subAccountId });
            
            // 2️⃣ Delete subaccount user
            const deletedSubAccount = await User.findByIdAndDelete(subAccountId);
            
            if (!deletedSubAccount) {
                return res.status(404).json({ message: "Subaccount not found" });
            }

            res.status(200).json({ message: "Subaccount deleted successfully" });

        } catch (error) {
            console.error("Error in /deleteSubAccount", error);
            res.status(500).json({message: "Server error"});
        }
    },

    getUserPermissions: async(req, res) => {
        try {
            const userId = req.query.userId;
            if (!userId) {
                return res.status(400).json({ error: 'User ID is required' });
            }
            const userPermissions = await Permission.findOne({userId: userId});

            if (!userPermissions) {
                return res.json({ permissions: []})
            }

            return res.json({ permissions: userPermissions})

        } catch (error) {
            console.error("Error in /getUserPermissions", error);
            res.status(500).json({message: "Server error"});
        }
    }
};

