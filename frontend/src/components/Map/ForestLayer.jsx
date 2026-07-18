import "../../styles/popup.css";

import { GeoJSON, useMap } from "react-leaflet";
import { useEffect, useMemo, useRef } from "react";

export default function ForestLayer({

    forests = [],

    filters,

    selectedForest,

    onSelect

}) {

    const map = useMap();

    const geoJsonRef = useRef(null);

    const layerMap = useRef({});

    /*************************************************
     * DEBUG
     *************************************************/

    console.log("=================================");
    console.log("ForestLayer Render");
    console.log("Received forests:", forests.length);
    console.log(forests);

    /*************************************************
     * FILTER
     *************************************************/

    const filteredGeoJSON = useMemo(() => {

        const features = forests.filter(feature => {

            const p = feature.properties || {};

            const search = (filters?.search || "").toLowerCase();

            const matchSearch =

                search === "" ||

                p.name?.toLowerCase().includes(search) ||

                p.region?.toLowerCase().includes(search) ||

                p.prefecture?.toLowerCase().includes(search) ||

                p.commune?.toLowerCase().includes(search) ||

                p.village?.toLowerCase().includes(search);

            const matchType =
                !filters?.forest_type ||
                p.forest_type === filters.forest_type;

            const matchRegion =
                !filters?.region ||
                p.region === filters.region;

            const matchPrefecture =
                !filters?.prefecture ||
                p.prefecture === filters.prefecture;

            return (
                matchSearch &&
                matchType &&
                matchRegion &&
                matchPrefecture
            );

        });

        console.log("Filtered:", features.length);

        if (features.length > 0) {

            console.log("First feature:");
            console.log(features[0]);

            console.log("Geometry:");
            console.log(features[0].geometry);

        }

        return {

            type: "FeatureCollection",

            features

        };

    }, [forests, filters]);

    /*************************************************
     * STYLE
     *************************************************/

    function getStyle(feature) {

        console.log(
            "Styling:",
            feature.properties?.name
        );

        return {

            color: "#008000",
            fillColor: "#00AA00",
            weight: 3,
            fillOpacity: 0.5

        };

    }

    /*************************************************
     * SELECT FROM TABLE
     *************************************************/

    useEffect(() => {

        if (!selectedForest) return;

        const layer =
            layerMap.current[selectedForest.properties.id];

        if (!layer) return;

        map.fitBounds(layer.getBounds(), {

            padding: [40, 40]

        });

        layer.openPopup();

    }, [selectedForest, map]);

    /*************************************************
     * AUTO ZOOM
     *************************************************/

    useEffect(() => {

        if (!geoJsonRef.current) return;

        const bounds = geoJsonRef.current.getBounds();

        console.log("GeoJSON bounds:", bounds);

        if (bounds.isValid()) {

            console.log("Bounds valid");

            map.fitBounds(bounds, {

                padding: [30, 30]

            });

        }
        else {

            console.log("Bounds INVALID");

        }

    }, [filteredGeoJSON, map]);

    /*************************************************
     * RENDER
     *************************************************/

    return (

        <GeoJSON

            ref={geoJsonRef}

            data={filteredGeoJSON}

            style={getStyle}

            onEachFeature={(feature, layer) => {

                console.log(
                    "Rendering:",
                    feature.properties?.name
                );

                console.log(
                    "Geometry:",
                    feature.geometry
                );

                console.log(
                    "Layer:",
                    layer
                );

                layerMap.current[
                    feature.properties.id
                ] = layer;

                layer.bindPopup(

                    `<b>${feature.properties.name}</b>`

                );

                layer.on("click", () => {

                    console.log(
                        "Clicked:",
                        feature.properties.name
                    );

                    onSelect?.(feature);

                });

            }}

        />

    );

}