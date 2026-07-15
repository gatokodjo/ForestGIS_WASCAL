import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";

import "@geoman-io/leaflet-geoman-free";
import "@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css";

export default function DrawControls({

    polygon,

    setPolygon

}) {

    const map = useMap();

    const featureGroup = useRef(null);

    const currentLayer = useRef(null);

    useEffect(() => {

        if (!map) return;

        if (!featureGroup.current) {

            featureGroup.current = new L.FeatureGroup();

            map.addLayer(featureGroup.current);

        }

        map.pm.addControls({

            position: "topleft",

            drawMarker: false,

            drawCircle: false,

            drawCircleMarker: false,

            drawPolyline: false,

            drawRectangle: false,

            drawText: false,

            drawPolygon: true,

            editMode: true,

            dragMode: true,

            cutPolygon: false,

            removalMode: true

        });

        /******************************************
         * DRAW
         ******************************************/

        const handleCreate = (e) => {

            /* Remove previous polygon */

            featureGroup.current.clearLayers();

            currentLayer.current = e.layer;

            featureGroup.current.addLayer(currentLayer.current);

            /* Enable editing immediately */

            currentLayer.current.pm.enable({

                allowSelfIntersection: false

            });

            /* Return GeoJSON */

            setPolygon(

                currentLayer.current.toGeoJSON().geometry

            );

            /* Zoom to polygon */

            map.fitBounds(

                currentLayer.current.getBounds(),

                {

                    padding: [30, 30]

                }

            );

        };

        /******************************************
         * EDIT
         ******************************************/

        const handleEdit = () => {

            if (!currentLayer.current) return;

            setPolygon(

                currentLayer.current.toGeoJSON().geometry

            );

        };

        /******************************************
         * DELETE
         ******************************************/

        const handleRemove = () => {

            featureGroup.current.clearLayers();

            currentLayer.current = null;

            setPolygon(null);

        };

        map.on("pm:create", handleCreate);

        map.on("pm:edit", handleEdit);

        map.on("pm:remove", handleRemove);

        return () => {

            map.off("pm:create", handleCreate);

            map.off("pm:edit", handleEdit);

            map.off("pm:remove", handleRemove);

            if (featureGroup.current) {

                featureGroup.current.clearLayers();

                map.removeLayer(featureGroup.current);

            }

        };

    }, [map, setPolygon]);

    /******************************************
     * DISPLAY EXISTING POLYGON
     ******************************************/

    useEffect(() => {

        if (!map) return;

        if (!featureGroup.current) return;

        featureGroup.current.clearLayers();

        currentLayer.current = null;

        if (!polygon) return;

        const geoLayer = L.geoJSON(

            {

                type: "Feature",

                geometry: polygon

            },

            {

                style: {

                    color: "#00AA00",

                    weight: 3,

                    fillOpacity: 0.35

                }

            }

        );

        geoLayer.eachLayer(layer => {

            currentLayer.current = layer;

            featureGroup.current.addLayer(layer);

            layer.pm.enable({

                allowSelfIntersection: false

            });

        });

    }, [polygon, map]);

    return null;

}