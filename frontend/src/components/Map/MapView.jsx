import {
    MapContainer,
    TileLayer,
    LayersControl,
    ScaleControl,
    ZoomControl
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";

import ForestLayer from "./ForestLayer";
import DrawControls from "../gis/DrawControls";
import LocateButton from "../gis/LocateButton";

const { BaseLayer } = LayersControl;

export default function MapView({

    forests,

    filters,

    selectedForest,

    onSelectForest,

    polygon,

    setPolygon,

    setGpsLocation

}) {

    return (

        <MapContainer
            center={[8.6195, 0.8248]}
            zoom={8}
            minZoom={6}
            maxZoom={20}
            zoomControl={false}
            style={{
                height: "100%",
                width: "100%"
            }}
        >

            {/* ==========================================
                ZOOM
            ========================================== */}

            <ZoomControl position="topright" />

            {/* ==========================================
                BASE MAPS
            ========================================== */}

            <LayersControl position="topright">

                <BaseLayer checked name="Esri Satellite">

                    <TileLayer
                        url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                        attribution="Tiles © Esri"
                    />

                </BaseLayer>

                <BaseLayer name="OpenStreetMap">

                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution="© OpenStreetMap contributors"
                    />

                </BaseLayer>

            </LayersControl>

            {/* ==========================================
                LABELS
            ========================================== */}

            <TileLayer
                url="https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"
                attribution="Esri"
                pane="overlayPane"
            />

            {/* ==========================================
                SCALE
            ========================================== */}

            <ScaleControl position="bottomleft" />

            {/* ==========================================
                FOREST LAYER
            ========================================== */}

            <ForestLayer

                /*forests={forests}

                filters={filters}*/

                selectedForest={selectedForest}

                onSelect={onSelectForest}

            />

            {/* ==========================================
                DRAW / EDIT POLYGONS
            ========================================== */}

            {/*<DrawControls

                polygon={polygon}

                setPolygon={setPolygon}

            />*/}

            {/* ==========================================
                GPS LOCATION
            ========================================== */}

            {/*<LocateButton

                setGpsLocation={setGpsLocation}

            />*/}

        </MapContainer>

    );

}