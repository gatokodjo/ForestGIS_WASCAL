const express = require("express");
const router = express.Router();

const multer = require("multer");
const path = require("path");

// Optional: protect uploads
// const auth = require("../middleware/authMiddleware");

// =========================================
// Storage Configuration
// =========================================

const storage = multer.diskStorage({

    destination(req, file, cb) {

        cb(null, path.join(__dirname, "../uploads"));

    },

    filename(req, file, cb) {

        const ext = path.extname(file.originalname);

        const uniqueName =
            "forest_" +
            Date.now() +
            "_" +
            Math.round(Math.random() * 1e9) +
            ext;

        cb(null, uniqueName);

    }

});

// =========================================
// Allowed File Types
// =========================================

const fileFilter = (req, file, cb) => {

    const allowed = [

        "image/jpeg",
        "image/png",
        "image/webp",
        "image/jpg"

    ];

    if (allowed.includes(file.mimetype)) {

        cb(null, true);

    } else {

        cb(

            new Error(

                "Only JPG, JPEG, PNG and WEBP images are allowed."

            ),

            false

        );

    }

};

// =========================================
// Multer
// =========================================

const upload = multer({

    storage,

    fileFilter,

    limits: {

        fileSize: 10 * 1024 * 1024 // 10 MB

    }

});

// =========================================
// Upload Route
// =========================================

// router.post("/", auth, upload.array("photos", 10), ...

router.post(

    "/",

    upload.array("photos", 10),

    (req, res) => {

        if (!req.files || req.files.length === 0) {

            return res.status(400).json({

                success: false,

                message: "No images uploaded."

            });

        }

        const files = req.files.map(file => ({

            filename: file.filename,

            originalname: file.originalname,

            path: `/uploads/${file.filename}`

        }));

        res.json({

            success: true,

            files

        });

    }

);

module.exports = router;