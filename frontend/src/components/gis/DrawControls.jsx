import { useEffect } from "react";
import { useMap } from "react-leaflet";

import "@geoman-io/leaflet-geoman-free";
import "@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css";

export default function DrawControls({

    polygon,
    setPolygon

}) {

    const map = useMap();

    useEffect(() => {

        if (!map) return;

        console.log("Leaflet map:", map);
        console.log("Geoman:", map.pm);

        if (!map.pm) {

            console.error("❌ Geoman failed to load.");

            return;

        }

        /******************************************
         * DRAW CONTROLS
         ******************************************/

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
         * CREATE POLYGON
         ******************************************/

        function handleCreate(e) {

            const geometry = e.layer.toGeoJSON().geometry;

            console.log("Polygon created:", geometry);

            setPolygon(geometry);

        }

        map.on("pm:create", handleCreate);

        return () => {

            map.off("pm:create", handleCreate);

            if (map.pm) {

                map.pm.removeControls();

            }

        };

    }, [map]);

    return null;

}