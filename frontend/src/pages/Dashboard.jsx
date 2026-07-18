import { useState, useEffect } from "react";

import { getForests } from "../services/forestService";

import DashboardLayout from "../layouts/DashboardLayout";

import MapView from "../components/Map/MapView";

import ForestForm from "../components/Forest/ForestForm";

import ForestTable from "../components/Forest/ForestTable";

import ForestFilter from "../components/Forest/ForestFilter";

import ForestDetails from "../components/Forest/ForestDetails";

export default function Dashboard() {

    /******************************************
     * SELECTED FOREST
     ******************************************/

    const [selectedForest, setSelectedForest] = useState(null);

    /******************************************
     * DRAWN POLYGON
     ******************************************/

    const [polygon, setPolygon] = useState(null);

    /******************************************
     * GPS LOCATION
     ******************************************/

    const [gpsLocation, setGpsLocation] = useState({

        latitude: "",

        longitude: "",

        altitude: "",

        gps_accuracy: ""

    });

    /******************************************
     * REFRESH FLAG
     ******************************************/

    const [refresh, setRefresh] = useState(false);

    /******************************************
     * FOREST DATA
     ******************************************/

    const [forests, setForests] = useState([]);

    /******************************************
     * FILTER OPTIONS
     ******************************************/

    const [forestTypes, setForestTypes] = useState([]);

    const [regions, setRegions] = useState([]);

    const [prefectures, setPrefectures] = useState([]);

    /******************************************
     * ACTIVE FILTERS
     ******************************************/

    const [filters, setFilters] = useState({

        forest_type: "",

        region: "",

        prefecture: "",

        search: ""

    });

    /******************************************
     * LOAD FORESTS
     ******************************************/

    useEffect(() => {

        loadForests();

    }, [refresh]);

    async function loadForests() {

        try {

            const res = await getForests();

            const features = res.data.features || [];

            setForests(features);

            setForestTypes(

                [...new Set(

                    features

                        .map(f => f.properties?.forest_type)

                        .filter(Boolean)

                )].sort()

            );

            setRegions(

                [...new Set(

                    features

                        .map(f => f.properties?.region)

                        .filter(Boolean)

                )].sort()

            );

            setPrefectures(

                [...new Set(

                    features

                        .map(f => f.properties?.prefecture)

                        .filter(Boolean)

                )].sort()

            );

        }

        catch (err) {

            console.error("Unable to load forests:", err);

        }

    }

    /******************************************
     * REFRESH DATABASE
     ******************************************/

    function refreshForests() {

        setRefresh(prev => !prev);

    }

    /******************************************
     * UI
     ******************************************/

    return (

        <DashboardLayout>

            <div className="content">

                {/* ======================================
                    LEFT PANEL
                ======================================= */}

                <div className="left-panel">

                    <ForestFilter

                        forests={forests}

                        filters={filters}

                        setFilters={setFilters}

                        forestTypes={forestTypes}

                        regions={regions}

                        prefectures={prefectures}

                    />

                    <ForestTable

                        forests={forests}

                        filters={filters}

                        onSelect={setSelectedForest}

                        onDeleted={refreshForests}

                    />

                </div>

                {/* ======================================
                    MAP
                ======================================= */}

                <div className="map-panel">

                    <MapView

                        forests={forests}

                        filters={filters}

                        selectedForest={selectedForest}

                        onSelectForest={setSelectedForest}

                        polygon={polygon}

                        setPolygon={setPolygon}

                        setGpsLocation={setGpsLocation}

                    />

                </div>

                {/* ======================================
                    RIGHT PANEL
                ======================================= */}

                <div className="right-panel">

                    <ForestForm

                        token={localStorage.getItem("token")}

                        selectedForest={selectedForest}

                        polygon={polygon}

                        gpsLocation={gpsLocation}

                        onSaved={refreshForests}

                        onCancel={() => setSelectedForest(null)}

                    />

                </div>

            </div>

        </DashboardLayout>

    );

}