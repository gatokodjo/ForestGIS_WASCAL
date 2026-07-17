import { useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import MapView from "../components/Map/MapView";

import ForestForm from "../components/Forest/ForestForm";

import ForestTable from "../components/Forest/ForestTable";

export default function Dashboard() {

    const [selectedForest, setSelectedForest] = useState(null);

    const [polygon, setPolygon] = useState(null);

    const [refresh, setRefresh] = useState(false);

    const [gpsLocation, setGpsLocation] = useState({
        latitude: "",
        longitude: "",
        altitude: "",
        gps_accuracy: ""
    });

    const [geometry, setGeometry] = useState(null);

    function refreshForests() {

        setRefresh(prev => !prev);

    }

    return (

        <DashboardLayout>

            <div className="content">

                <div className="left-panel">

                    <ForestTable

                        refresh={refresh}

                        onSelect={setSelectedForest}

                    />

                </div>

                <div className="map-panel">

                    <MapView

                        selectedForest={selectedForest}

                        onSelectForest={setSelectedForest}

                        polygon={polygon}

                        setPolygon={setPolygon}

                        gpsLocation={gpsLocation}

                        setGpsLocation={setGpsLocation}

                        geometry={geometry}

                        setGeometry={setGeometry}

                        refresh={refresh}

                    />

                </div>

                <div className="right-panel">

                    <ForestForm

                        token={localStorage.getItem("token")}

                        selectedForest={selectedForest}

                        polygon={polygon}

                        geometry={geometry}

                        gpsLocation={gpsLocation}

                        onSaved={refreshForests}

                        onCancel={() => setSelectedForest(null)}

                    />

                </div>

            </div>

        </DashboardLayout>

    );

}