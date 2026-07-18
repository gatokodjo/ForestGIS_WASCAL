import { useEffect, useState } from "react";

import {

    addForest,

    updateForest

} from "../../services/forestService";

import ImageUploader from "../ImageUploader";

export default function ForestForm({

    token,

    polygon,

    geometry,

    gpsLocation,

    selectedForest,

    onSaved,

    onCancel

}) {

    /************************************************
     * FORM STATE
     ************************************************/

    const emptyForest = {

        name: "",

        forest_type: "Sacred Forest",

        region: "",

        prefecture: "",

        commune: "",

        village: "",

        latitude: "",

        longitude: "",

        altitude: "",

        gps_accuracy: "",

        history: "",

        traditional_importance: "",

        species: "",

        threats: "",

        recommendation: "",

        geometry: null,

        photos: []

    };

    const [forest, setForest] = useState(emptyForest);

    const [loading, setLoading] = useState(false);

    const [errors, setErrors] = useState({});

    const [message, setMessage] = useState("");

    const payload = {

        ...forest,

        geometry: forest.geometry

    };

    /************************************************
     * EDIT MODE
     ************************************************/

    useEffect(() => {

        if (selectedForest) {

            setForest({

                name: selectedForest.properties?.name || "",

                forest_type:

                    selectedForest.properties?.forest_type ||

                    "Sacred Forest",

                region:

                    selectedForest.properties?.region || "",

                prefecture:

                    selectedForest.properties?.prefecture || "",

                commune:

                    selectedForest.properties?.commune || "",

                village:

                    selectedForest.properties?.village || "",

                latitude:

                    selectedForest.properties?.latitude || "",

                longitude:

                    selectedForest.properties?.longitude || "",

                altitude:

                    selectedForest.properties?.altitude || "",

                gps_accuracy:

                    selectedForest.properties?.gps_accuracy || "",

                history:

                    selectedForest.properties?.history || "",

                traditional_importance:

                    selectedForest.properties
                        ?.traditional_importance || "",

                species:

                    selectedForest.properties?.species || "",

                threats:

                    selectedForest.properties?.threats || "",

                recommendation:

                    selectedForest.properties
                        ?.recommendation || "",

                /*photos:

                    selectedForest.properties?.photos || []*/

                geometry:
                    selectedForest.geometry || null,

                photos:
                    Array.isArray(selectedForest.properties?.photos)
                        ? selectedForest.properties.photos
                        : []

            });

        }

        else {

            setForest(emptyForest);

        }

    }, [selectedForest]);



    useEffect(() => {

        if (!gpsLocation?.latitude || !gpsLocation?.longitude) return;

        setForest(prev => ({

            ...prev,

            latitude: gpsLocation.latitude,

            longitude: gpsLocation.longitude,

            altitude: gpsLocation.altitude ?? "",

            gps_accuracy: gpsLocation.gps_accuracy ?? ""

        }));

    }, [gpsLocation]);


    useEffect(() => {

        if (!forest.geometry) return;

        setForest(prev => ({

            ...prev,

            geometry: forest.geometry

        }));

    }, [forest.geometry]);



    /************************************************
     * HANDLE INPUT
     ************************************************/

    function handleChange(e) {

        const { name, value } = e.target;

        setForest(prev => ({

            ...prev,

            [name]: value

        }));

    }

    /************************************************
     * IMAGE HANDLER
     ************************************************/

    function handleImages(files) {

        setForest(prev => ({

            ...prev,

            photos: files

        }));

    }

    /************************************************
     * RESET FORM
     ************************************************/

    function clearForm() {

        setForest(emptyForest);

        setErrors({});

        setMessage("");

    }

    /************************************************
     * VALIDATION
     ************************************************/

    function validate() {

        const e = {};

        if (!forest.name.trim())

            e.name = "Forest name is required.";

        if (!forest.region.trim())

            e.region = "Region is required.";

        if (!forest.prefecture.trim())

            e.prefecture = "Prefecture is required.";

        if (!forest.commune.trim())

            e.commune = "Commune is required.";

        if (!forest.latitude)

            e.latitude = "Latitude required.";

        if (!forest.longitude)

            e.longitude = "Longitude required.";

        if (!polygon)

            e.geometry =

                "Please draw the forest boundary on the map.";

        setErrors(e);

        return Object.keys(e).length === 0;

    }

    /************************************************
     * SAVE
     ************************************************/

    async function handleSubmit(e) {

        e.preventDefault();

        if (!validate()) return;

        setLoading(true);

        setMessage("");

        try {

            const payload = {

                ...forest,

                geometry: polygon

            };

            if (selectedForest) {

                await updateForest(

                    selectedForest.properties.id,

                    payload,

                    token

                );

                setMessage(

                    `Forest "${forest.name}" updated successfully.`

                );

            }

            else {

                await addForest(

                    payload,

                    token

                );

                setMessage(

                    `Forest "${forest.name}" saved successfully.`

                );

            }

            clearForm();

            setPolygon(null);

            if (onSaved)

                onSaved();

        }

        catch (err) {

            console.error(err);

            setMessage(

                "Unable to save forest."

            );

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <form

            className="forest-form"

            onSubmit={handleSubmit}

        >
            {/* ==========================================
                TITLE
            =========================================== */}

            <div className="form-header">

                <h2>

                    {selectedForest

                        ? "Edit Forest"

                        : "Register New Forest"}

                </h2>

                <p>

                    Enter the administrative information and
                    GPS coordinates of the forest.

                </p>

            </div>

            {/* ==========================================
                SUCCESS / ERROR MESSAGE
            =========================================== */}

            {

                message && (

                    <div className="form-message">

                        {message}

                    </div>

                )

            }

            {/* ==========================================
                FOREST INFORMATION
            =========================================== */}

            <section className="form-section">

                <h3>Forest Information</h3>

                <div className="grid-2">

                    <div>

                        <label>

                            Forest Name *

                        </label>

                        <input

                            type="text"

                            name="name"

                            value={forest.name}

                            onChange={handleChange}

                            placeholder="Forest name"

                        />

                        {

                            errors.name &&

                            <small className="error">

                                {errors.name}

                            </small>

                        }

                    </div>

                    <div>

                        <label>

                            Forest Type

                        </label>

                        <select

                            name="forest_type"

                            value={forest.forest_type}

                            onChange={handleChange}

                        >

                            <option>

                                Sacred Forest

                            </option>

                            <option>

                                Classified Forest

                            </option>

                            <option>

                                Community Forest

                            </option>

                            <option>

                                National Park

                            </option>

                            <option>

                                Protected Area

                            </option>

                        </select>

                    </div>

                </div>

            </section>

            {/* ==========================================
                ADMINISTRATIVE INFORMATION
            =========================================== */}

            <section className="form-section">

                <h3>

                    Administrative Information

                </h3>

                <div className="grid-2">

                    <div>

                        <label>

                            Region *

                        </label>

                        <input

                            type="text"

                            name="region"

                            value={forest.region}

                            onChange={handleChange}

                        />

                        {

                            errors.region &&

                            <small className="error">

                                {errors.region}

                            </small>

                        }

                    </div>

                    <div>

                        <label>

                            Prefecture *

                        </label>

                        <input

                            type="text"

                            name="prefecture"

                            value={forest.prefecture}

                            onChange={handleChange}

                        />

                        {

                            errors.prefecture &&

                            <small className="error">

                                {errors.prefecture}

                            </small>

                        }

                    </div>

                    <div>

                        <label>

                            Commune

                        </label>

                        <input

                            type="text"

                            name="commune"

                            value={forest.commune}

                            onChange={handleChange}

                        />

                    </div>

                    <div>

                        <label>

                            Village

                        </label>

                        <input

                            type="text"

                            name="village"

                            value={forest.village}

                            onChange={handleChange}

                        />

                    </div>

                </div>

            </section>

            {/* ==========================================
                GPS INFORMATION
            =========================================== */}

            <section className="form-section">

                <h3>

                    📍 GPS Coordinates

                </h3>

                <div className="grid-2">

                    <div>

                        <label>

                            Latitude *

                        </label>

                        <input

                            type="number"

                            step="0.000001"

                            name="latitude"

                            value={forest.latitude}

                            onChange={handleChange}

                        />

                        {

                            errors.latitude &&

                            <small className="error">

                                {errors.latitude}

                            </small>

                        }

                    </div>

                    <div>

                        <label>

                            Longitude *

                        </label>

                        <input

                            type="number"

                            step="0.000001"

                            name="longitude"

                            value={forest.longitude}

                            onChange={handleChange}

                        />

                        {

                            errors.longitude &&

                            <small className="error">

                                {errors.longitude}

                            </small>

                        }

                    </div>

                    <div>

                        <label>

                            Altitude (m)

                        </label>

                        <input

                            type="number"

                            step="0.1"

                            name="altitude"

                            value={forest.altitude}

                            onChange={handleChange}

                        />

                    </div>

                    <div>

                        <label>

                            GPS Accuracy (m)

                        </label>

                        <input

                            type="number"

                            step="0.1"

                            name="gps_accuracy"

                            value={forest.gps_accuracy}

                            onChange={handleChange}

                        />

                    </div>

                </div>

                <div
                    style={{
                        marginTop: "15px",
                        padding: "12px",
                        borderRadius: "6px",
                        background: "#eef7ee",
                        border: "1px solid #b8d8b8"
                    }}
                >

                    <strong>Boundary Polygon</strong>

                    <br />

                    {

                        polygon

                            ? (

                                <span
                                    style={{
                                        color: "green"
                                    }}
                                >

                                    ✓ Polygon captured and ready to save.

                                </span>

                            )

                            : (

                                <span
                                    style={{
                                        color: "#d35400"
                                    }}
                                >

                                    Draw the forest boundary on the map before saving.

                                </span>

                            )

                    }

                    {

                        errors.geometry &&

                        <div
                            className="error"
                            style={{
                                marginTop: "8px"
                            }}
                        >

                            {errors.geometry}

                        </div>

                    }

                </div>

            </section>
            {/* ==========================================
                ECOLOGICAL INFORMATION
            =========================================== */}

            <section className="form-section">

                <h3>Ecological Information</h3>

                <div className="grid-1">

                    <div>

                        <label>

                            Forest History

                        </label>

                        <textarea

                            name="history"

                            rows="4"

                            value={forest.history}

                            onChange={handleChange}

                            placeholder="Describe the history of this forest..."

                        />

                    </div>

                    <div>

                        <label>

                            Traditional Importance

                        </label>

                        <textarea

                            name="traditional_importance"

                            rows="3"

                            value={forest.traditional_importance}

                            onChange={handleChange}

                            placeholder="Cultural or spiritual significance..."

                        />

                    </div>

                    <div>

                        <label>

                            Species

                        </label>

                        <textarea

                            name="species"

                            rows="4"

                            value={forest.species}

                            onChange={handleChange}

                            placeholder="Main flora and fauna..."

                        />

                    </div>

                    <div>

                        <label>

                            Threats

                        </label>

                        <textarea

                            name="threats"

                            rows="3"

                            value={forest.threats}

                            onChange={handleChange}

                            placeholder="Illegal logging, agriculture, fire..."

                        />

                    </div>

                    <div>

                        <label>

                            Recommendations

                        </label>

                        <textarea

                            name="recommendation"

                            rows="4"

                            value={forest.recommendation}

                            onChange={handleChange}

                            placeholder="Conservation recommendations..."

                        />

                    </div>

                </div>

            </section>

            {/* ==========================================
                PHOTO UPLOAD
            =========================================== */}

            <section className="form-section">

                <h3>

                    📷 Forest Photos

                </h3>

                <p
                    style={{
                        color: "#666",
                        marginBottom: "15px"
                    }}
                >

                    Upload photographs of the forest,
                    vegetation, wildlife or landmarks.

                </p>


                <p>

                    {forest.photos.length}

                    {" "}

                    image(s) uploaded

                </p>


                <ImageUploader

                    onChange={handleImages}

                    files={forest.photos}

                />

            </section>

            {/* ==========================================
                ACTION BUTTONS
            =========================================== */}

            <section className="form-buttons">

                <button

                    type="submit"

                    disabled={loading}

                    className="btn btn-success"

                >

                    {

                        loading

                            ? "Saving..."

                            : selectedForest

                                ? "Update Forest"

                                : "Save Forest"

                    }

                </button>

                <button

                    type="button"

                    className="btn btn-secondary"

                    onClick={clearForm}

                    disabled={loading}

                >

                    Clear Form

                </button>

                {

                    onCancel && (

                        <button

                            type="button"

                            className="btn btn-danger"

                            onClick={onCancel}

                            disabled={

                                loading ||

                                !forest.geometry

                            }

                        >

                            Cancel

                        </button>

                    )

                }

            </section>
        </form>

    );

}