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
     * FILTER FORESTS
     *************************************************/

    const filteredGeoJSON = useMemo(() => {

        const features = forests.filter(feature => {

            const p = feature.properties;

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

        return {

            type: "FeatureCollection",

            features

        };

    }, [forests, filters]);

    /*************************************************
     * STYLE
     *************************************************/

    function getStyle(feature) {

        switch (feature.properties.forest_type) {

            case "Sacred Forest":

                return {

                    color: "#1B5E20",

                    fillColor: "#1B5E20",

                    weight: 2,

                    fillOpacity: 0.45

                };

            case "Classified Forest":

                return {

                    color: "#1565C0",

                    fillColor: "#1565C0",

                    weight: 2,

                    fillOpacity: 0.45

                };

            case "National Park":

                return {

                    color: "#EF6C00",

                    fillColor: "#EF6C00",

                    weight: 2,

                    fillOpacity: 0.45

                };

            case "Community Forest":

                return {

                    color: "#6A1B9A",

                    fillColor: "#6A1B9A",

                    weight: 2,

                    fillOpacity: 0.45

                };

            default:

                return {

                    color: "#2E7D32",

                    fillColor: "#2E7D32",

                    weight: 2,

                    fillOpacity: 0.45

                };

        }

    }

    /*************************************************
     * HOVER
     *************************************************/

    function highlightFeature(e) {

        const layer = e.target;

        layer.setStyle({

            weight: 4,

            color: "#FFD700",

            fillOpacity: 0.70

        });

        layer.bringToFront();

    }

    function resetHighlight(e) {

        if (geoJsonRef.current) {

            geoJsonRef.current.resetStyle(e.target);

        }

    }

    /*************************************************
     * MAP CLICK
     *************************************************/

    function zoomToFeature(layer, feature) {

        map.fitBounds(

            layer.getBounds(),

            {

                padding: [40, 40],

                animate: true

            }

        );

        layer.openPopup();

        onSelect?.(feature);

    }

    /*************************************************
     * TABLE → MAP
     *************************************************/

    useEffect(() => {

        if (!selectedForest) return;

        const layer =

            layerMap.current[selectedForest.properties.id];

        if (!layer) return;

        map.fitBounds(

            layer.getBounds(),

            {

                padding: [50, 50],

                animate: true

            }

        );

        layer.setStyle({

            color: "#FFD700",

            weight: 5,

            fillOpacity: 0.75

        });

        layer.openPopup();

        setTimeout(() => {

            geoJsonRef.current?.resetStyle(layer);

        }, 2000);

    }, [selectedForest, map]);

    /*************************************************
     * AUTO ZOOM AFTER FILTERING
     *************************************************/

    useEffect(() => {

        if (

            filteredGeoJSON.features.length === 0 ||

            !geoJsonRef.current

        ) return;

        const bounds = geoJsonRef.current.getBounds();

        if (bounds.isValid()) {

            map.fitBounds(bounds, {

                padding: [30, 30]

            });

        }

    }, [filteredGeoJSON, map]);

    return (

        <GeoJSON

            ref={geoJsonRef}

            key={JSON.stringify(filters)}

            data={filteredGeoJSON}

            style={getStyle}

            onEachFeature={(feature, layer) => {

                layerMap.current[feature.properties.id] = layer;

                const photos = feature.properties.photos || [];

                const image =

                    photos.length

                        ? `http://localhost:3000${photos[0]}`

                        : "https://via.placeholder.com/300x180?text=No+Image";

                layer.bindPopup(`

                    <div class="forest-popup">

                        <img

                            src="${image}"

                            class="popup-image"

                        />

                        <h3>

                            ${feature.properties.name}

                        </h3>

                        <hr/>

                        <b>Forest Type</b><br/>

                        ${feature.properties.forest_type || "-"}<br/><br/>

                        <b>Region</b><br/>

                        ${feature.properties.region || "-"}<br/><br/>

                        <b>Village</b><br/>

                        ${feature.properties.village || "-"}<br/><br/>

                        <button

                            id="details-${feature.properties.id}"

                            class="popup-btn"

                        >

                            View Details

                        </button>

                    </div>

                `);

                layer.on("popupopen", () => {

                    const btn = document.getElementById(

                        `details-${feature.properties.id}`

                    );

                    if (btn) {

                        btn.onclick = () =>

                            onSelect?.(feature);

                    }

                });

                layer.on({

                    mouseover: highlightFeature,

                    mouseout: resetHighlight,

                    click: () => zoomToFeature(layer, feature)

                });

            }}

        />

    );

}