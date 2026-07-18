import { useState, useEffect } from "react";

import { getForests } from "../services/forestService";

import DashboardLayout from "../layouts/DashboardLayout";
import MapView from "../components/Map/MapView";
import ForestForm from "../components/Forest/ForestForm";
import ForestTable from "../components/Forest/ForestTable";
import ForestFilter from "../components/Forest/ForestFilter";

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

            console.log("========== API RESPONSE ==========");
            console.log(res.data);

            const features = res.data?.features || [];

            console.log("========== FEATURES ==========");
            console.log(features);

            console.log("========== FEATURES JSON ==========");
            console.log(JSON.stringify(features, null, 2));

            if (features.length > 0) {

                console.log("========== FIRST FEATURE ==========");
                console.log(features[0]);

                console.log("========== FIRST GEOMETRY ==========");
                console.log(features[0].geometry);

                console.log("========== FIRST PROPERTIES ==========");
                console.log(features[0].properties);

            }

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
     * DEBUG STATE
     ******************************************/

    useEffect(() => {

        console.log("========== REACT STATE ==========");
        console.log("forests:", forests);

    }, [forests]);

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