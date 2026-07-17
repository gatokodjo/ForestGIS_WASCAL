import { GeoJSON, useMap } from "react-leaflet";
import { useEffect, useRef, useState } from "react";
import { getForests } from "../../services/forestService";

export default function ForestLayer({

    refresh,

    selectedForest,

    onSelect

}) {

    const [geojson, setGeojson] = useState(null);

    const geoJsonRef = useRef(null);

    const layerMap = useRef({});

    const map = useMap();

    /*************************************************
     * LOAD FORESTS
     *************************************************/

    useEffect(() => {

        loadForests();

    }, [refresh]);

    async function loadForests() {

        try {

            layerMap.current = {};

            const res = await getForests();

            setGeojson(res.data);

        }

        catch (err) {

            console.error("Error loading forests:", err);

        }

    }

    /*************************************************
     * STYLE
     *************************************************/

    function getStyle(feature) {

        const type = feature.properties.forest_type;

        let color = "#2E7D32";

        switch (type) {

            case "Sacred Forest":
                color = "#1B5E20";
                break;

            case "Classified Forest":
                color = "#1565C0";
                break;

            case "National Park":
                color = "#EF6C00";
                break;

            case "Community Forest":
                color = "#6A1B9A";
                break;

            default:
                color = "#2E7D32";

        }

        return {

            color,

            fillColor: color,

            weight: 2,

            opacity: 1,

            fillOpacity: 0.45

        };

    }

    /*************************************************
     * HOVER EFFECTS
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
     * CLICK ON MAP
     *************************************************/

    function zoomToFeature(layer, feature) {

        map.fitBounds(layer.getBounds(), {

            padding: [40, 40],

            animate: true

        });

        layer.openPopup();

        if (onSelect) {

            onSelect(feature);

        }

    }

    /*************************************************
     * TABLE → MAP SYNCHRONIZATION
     *************************************************/

    useEffect(() => {

        if (!selectedForest) return;

        const id = selectedForest.properties?.id;

        const layer = layerMap.current[id];

        if (!layer) return;

        map.fitBounds(layer.getBounds(), {

            padding: [50, 50],

            animate: true

        });

        layer.setStyle({

            color: "#FFD700",

            weight: 5,

            fillOpacity: 0.75

        });

        layer.openPopup();

        setTimeout(() => {

            if (geoJsonRef.current) {

                geoJsonRef.current.resetStyle(layer);

            }

        }, 2000);

    }, [selectedForest, map]);

    if (!geojson) return null;

    return (

        <GeoJSON

            ref={geoJsonRef}

            data={geojson}

            style={getStyle}

            onEachFeature={(feature, layer) => {

                layerMap.current[feature.properties.id] = layer;

                layer.bindPopup(`

                    <div style="min-width:230px">

                        <h3>${feature.properties.name}</h3>

                        <hr/>

                        <b>Forest Type:</b>
                        ${feature.properties.forest_type || "-"}<br/>

                        <b>Region:</b>
                        ${feature.properties.region || "-"}<br/>

                        <b>Prefecture:</b>
                        ${feature.properties.prefecture || "-"}<br/>

                        <b>Commune:</b>
                        ${feature.properties.commune || "-"}<br/>

                        <b>Village:</b>
                        ${feature.properties.village || "-"}<br/><br/>

                        <b>Species</b><br/>
                        ${feature.properties.species || "-"}<br/><br/>

                        <b>Traditional Importance</b><br/>
                        ${feature.properties.traditional_importance || "-"}<br/><br/>

                        <b>Threats</b><br/>
                        ${feature.properties.threats || "-"}<br/><br/>

                        <b>Recommendation</b><br/>
                        ${feature.properties.recommendation || "-"}

                    </div>

                `);

                layer.on({

                    mouseover: highlightFeature,

                    mouseout: resetHighlight,

                    click: () => zoomToFeature(layer, feature)

                });

            }}

        />

    );

}