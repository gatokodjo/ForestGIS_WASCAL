const express = require("express");
const router = express.Router();

const pool = require("../db");
const auth = require("../middleware/authMiddleware");


/*******************************************************
 * GET ALL FORESTS
 * Returns GeoJSON FeatureCollection
 *******************************************************/
router.get("/", async (req, res) => {

    try {

        const sql = `
SELECT
    id,
    name,
    forest_type,
    region,
    prefecture,
    commune,
    village,
    latitude,
    longitude,
    altitude,
    gps_accuracy,
    history,
    traditional_importance,
    species,
    threats,
    recommendation,
    photos,
    created_at,
    updated_at,
    ST_AsGeoJSON(geometry) AS geojson
FROM forests
ORDER BY id;
`;

       const result = await pool.query(sql);
       console.log("Returned GeoJSON:");
       console.log(result.rows[0]?.geojson);

      const geojson = {
    type: "FeatureCollection",
    features: result.rows.map(row => ({

        type: "Feature",

        geometry: JSON.parse(row.geojson),

        properties: {

            id: row.id,
            name: row.name,
            forest_type: row.forest_type,
            region: row.region,
            prefecture: row.prefecture,
            commune: row.commune,
            village: row.village,
            latitude: row.latitude,
            longitude: row.longitude,
            altitude: row.altitude,
            gps_accuracy: row.gps_accuracy,
            history: row.history,
            traditional_importance: row.traditional_importance,
            species: row.species,
            threats: row.threats,
            recommendation: row.recommendation,
            photos: row.photos,
            created_at: row.created_at,
            updated_at: row.updated_at

        }

    }))
};

res.json(geojson);

    }

    catch (err) {

        console.log(err);

        res.status(500).json(err);

    }

});


/*******************************************************
 * GET ONE FOREST
 *******************************************************/
router.get("/:id", async (req, res) => {

    try {

        const result = await pool.query(

            `
            SELECT
            *,
            ST_AsGeoJSON(geometry)::json AS geo
            FROM forests
            WHERE id=$1
            `,

            [req.params.id]

        );

        if (result.rows.length === 0)

            return res.status(404).json({

                message: "Forest not found"

            });

        const r = result.rows[0];

        res.json({

            type: "Feature",

            geometry: r.geo,

            properties: r

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json(err);

    }

});


/*******************************************************
 * ADD FOREST
 *******************************************************/
router.post("/", auth, async (req, res) => {

    try {

        const f = req.body;

        const sql = `

        INSERT INTO forests(

        name,

        forest_type,

        region,

        prefecture,

        commune,

        village,

        latitude,

        longitude,

        altitude,

        gps_accuracy,

        history,

        traditional_importance,

        species,

        threats,

        recommendation,

        geometry

        )

        VALUES(

        $1,$2,$3,$4,$5,$6,

        $7,$8,$9,$10,

        $11,$12,$13,$14,$15,

        ST_Multi(

            ST_SetSRID(

                ST_GeomFromGeoJSON($16),

                4326

            )

        )

        )

        RETURNING id;

        `;

        const values = [

            f.name,

            f.forest_type,

            f.region,

            f.prefecture,

            f.commune,

            f.village,

            f.latitude,

            f.longitude,

            f.altitude,

            f.gps_accuracy,

            f.history,

            f.traditional_importance,

            f.species,

            f.threats,

            f.recommendation,

            JSON.stringify(f.geometry)

        ];

        const result = await pool.query(sql, values);

        res.json({

            success: true,

            id: result.rows[0].id

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json(err);

    }

});


/*******************************************************
 * UPDATE
 *******************************************************/
router.put("/:id", auth, async (req, res) => {

    try {

        const f = req.body;

        const sql = `

        UPDATE forests

        SET

        name=$1,

        forest_type=$2,

        region=$3,

        prefecture=$4,

        commune=$5,

        village=$6,

        latitude=$7,

        longitude=$8,

        altitude=$9,

        gps_accuracy=$10,

        history=$11,

        traditional_importance=$12,

        species=$13,

        threats=$14,

        recommendation=$15,

        geometry=ST_Multi(

            ST_SetSRID(

                ST_GeomFromGeoJSON($16),

                4326

            )

        ),

        updated_at=NOW()

        WHERE id=$17;

        `;

        const values = [

            f.name,

            f.forest_type,

            f.region,

            f.prefecture,

            f.commune,

            f.village,

            f.latitude,

            f.longitude,

            f.altitude,

            f.gps_accuracy,

            f.history,

            f.traditional_importance,

            f.species,

            f.threats,

            f.recommendation,

            JSON.stringify(f.geometry),

            req.params.id

        ];

        await pool.query(sql, values);

        res.json({

            success: true

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json(err);

    }

});


/*******************************************************
 * DELETE
 *******************************************************/
router.delete("/:id", auth, async (req, res) => {

    try {

        await pool.query(

            "DELETE FROM forests WHERE id=$1",

            [req.params.id]

        );

        res.json({

            success: true

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json(err);

    }

});

module.exports = router;