import { useState } from "react";
import "./ForestDetails.css";

export default function ForestDetails({ forest }) {


    const [selectedImage, setSelectedImage] = useState(null);

    const photos = Array.isArray(forest?.properties?.photos)
        ? forest.properties.photos
        : [];


    // ==========================================
    // EMPTY STATE
    // ==========================================

    if (!forest) {

        return (

            <div className="forest-details">

                <h2>Forest Details</h2>

                <div className="details-empty">

                    <div className="empty-icon">
                        🌳
                    </div>

                    <p>

                        Select a forest from the map or the database
                        to view its complete information.

                    </p>

                </div>

            </div>

        );

    }

    // ==========================================
    // FOREST DATA
    // ==========================================

    const p = forest.properties;

    return (

        <div className="forest-details">

            <h2>

                Forest Details

            </h2>

            {/* Part 2 starts here */}

            {/* ==========================================
                    ADMINISTRATIVE INFORMATION
                ========================================== */}

            <div className="details-section">

                <h3>📋 Administrative Information</h3>

                <table className="details-table">

                    <tbody>

                        <tr>
                            <td><strong>Forest Name</strong></td>
                            <td>{p.name || "-"}</td>
                        </tr>

                        <tr>
                            <td><strong>Forest Type</strong></td>
                            <td>{p.forest_type || "-"}</td>
                        </tr>

                        <tr>
                            <td><strong>Region</strong></td>
                            <td>{p.region || "-"}</td>
                        </tr>

                        <tr>
                            <td><strong>Prefecture</strong></td>
                            <td>{p.prefecture || "-"}</td>
                        </tr>

                        <tr>
                            <td><strong>Commune</strong></td>
                            <td>{p.commune || "-"}</td>
                        </tr>

                        <tr>
                            <td><strong>Village</strong></td>
                            <td>{p.village || "-"}</td>
                        </tr>

                    </tbody>

                </table>

            </div>

            {/* ==========================================
                        GPS INFORMATION
                ========================================== */}

            <div className="details-section">

                <h3>📍 GPS Information</h3>

                <table className="details-table">

                    <tbody>

                        <tr>
                            <td><strong>Latitude</strong></td>
                            <td>{p.latitude || "-"}</td>
                        </tr>

                        <tr>
                            <td><strong>Longitude</strong></td>
                            <td>{p.longitude || "-"}</td>
                        </tr>

                        <tr>
                            <td><strong>Altitude</strong></td>
                            <td>

                                {

                                    p.altitude

                                        ? `${p.altitude} m`

                                        : "-"

                                }

                            </td>
                        </tr>

                        <tr>
                            <td><strong>GPS Accuracy</strong></td>
                            <td>

                                {

                                    p.gps_accuracy

                                        ? `± ${p.gps_accuracy} m`

                                        : "-"

                                }

                            </td>
                        </tr>

                    </tbody>

                </table>

            </div>



            {/* ==========================================
                        ECOLOGICAL INFORMATION
                ========================================== */}

            <div className="details-section">

                <h3>🌿 Ecological Information</h3>

                <table className="details-table">

                    <tbody>

                        <tr>
                            <td><strong>Species</strong></td>
                            <td>{p.species || "-"}</td>
                        </tr>

                        <tr>
                            <td><strong>Traditional Importance</strong></td>
                            <td>{p.traditional_importance || "-"}</td>
                        </tr>

                        <tr>
                            <td><strong>Threats</strong></td>
                            <td>{p.threats || "-"}</td>
                        </tr>

                    </tbody>

                </table>

            </div>

            {/* ==========================================
                            HISTORY
                ========================================== */}

            <div className="details-section">

                <h3>📜 Forest History</h3>

                <div className="details-card">

                    {

                        p.history

                            ? p.history

                            : "No historical information available."

                    }

                </div>

            </div>

            {/* ==========================================
                    CONSERVATION RECOMMENDATION
                ========================================== */}

            <div className="details-section">

                <h3>💡 Conservation Recommendation</h3>

                <div className="details-card recommendation">

                    {

                        p.recommendation

                            ? p.recommendation

                            : "No recommendation available."

                    }

                </div>

            </div>




            {/* ==========================================
                            PHOTO GALLERY
                ========================================== */}

            <div className="details-section">

                <h3>📷 Forest Photo Gallery</h3>

                {

                    photos.length === 0 ? (

                        <div className="details-card">

                            No photographs available.

                        </div>

                    ) : (

                        <div className="gallery-grid">

                            {

                                photos.map((photo, index) => {

                                    const imageUrl =

                                        photo.startsWith("http")

                                            ? photo

                                            : `http://localhost:3000${photo}`;

                                    return (

                                        <img

                                            key={index}

                                            src={imageUrl}

                                            alt={`Forest ${index + 1}`}

                                            className="gallery-thumb"

                                            onClick={() =>

                                                setSelectedImage(imageUrl)

                                            }

                                        />

                                    );

                                })

                            }

                        </div>

                    )

                }

            </div>


            {/* ==========================================
                            IMAGE MODAL
                ========================================== */}

            {

                selectedImage && (

                    <div

                        className="image-modal"

                        onClick={() =>

                            setSelectedImage(null)

                        }

                    >

                        <img

                            src={selectedImage}

                            alt="Forest"

                            className="image-preview"

                        />

                    </div>

                )

            }



        </div>

    );

}