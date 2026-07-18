import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";

{/*import "leaflet.locatecontrol";
import "leaflet.locatecontrol/dist/L.Control.Locate.min.css";*/}

export default function LocateButton({ setGpsLocation }) {

    const map = useMap();

    const markerRef = useRef(null);
    const circleRef = useRef(null);
    const locateControlRef = useRef(null);

    useEffect(() => {

        if (!map) return;

        // Avoid adding the control twice
        if (locateControlRef.current) return;

        locateControlRef.current = L.control.locate({

            position: "topleft",

            flyTo: true,

            keepCurrentZoomLevel: false,

            initialZoomLevel: 18,

            cacheLocation: false,

            drawCircle: false,

            showCompass: true,

            icon: "fa fa-location-arrow",

            strings: {

                title: "Locate my position"

            },

            locateOptions: {

                enableHighAccuracy: true,

                maximumAge: 0,

                timeout: 15000,

                maxZoom: 19

            }

        });

        locateControlRef.current.addTo(map);

        //--------------------------------------------------
        // GPS SUCCESS
        //--------------------------------------------------

        const handleLocationFound = (e) => {

            if (markerRef.current) {

                markerRef.current.remove();

            }

            if (circleRef.current) {

                circleRef.current.remove();

            }

            markerRef.current = L.marker(e.latlng)

                .addTo(map)

                .bindPopup(`
                    <b>Current GPS Position</b><br/>
                    <b>Latitude:</b> ${e.latitude.toFixed(6)}<br/>
                    <b>Longitude:</b> ${e.longitude.toFixed(6)}<br/>
                    <b>Altitude:</b> ${
                        e.altitude != null
                            ? e.altitude.toFixed(2) + " m"
                            : "Unavailable"
                    }<br/>
                    <b>Accuracy:</b> ${Math.round(e.accuracy)} m
                `)

                .openPopup();

            circleRef.current = L.circle(e.latlng, {

                radius: e.accuracy,

                color: "#1976D2",

                fillColor: "#1976D2",

                fillOpacity: 0.15,

                weight: 2

            }).addTo(map);

            map.flyTo(e.latlng, 18, {

                animate: true,

                duration: 1.5

            });

            // Send coordinates to ForestForm

            if (setGpsLocation) {

                setGpsLocation({

                    latitude: Number(e.latitude.toFixed(6)),

                    longitude: Number(e.longitude.toFixed(6)),

                    altitude:

                        e.altitude != null

                            ? Number(e.altitude.toFixed(2))

                            : "",

                    gps_accuracy: Math.round(e.accuracy)

                });

            }

        };

        //--------------------------------------------------
        // GPS ERROR
        //--------------------------------------------------

        const handleLocationError = (err) => {

            console.error(err);

            alert(
                "Unable to obtain your GPS location.\n\n" +
                err.message
            );

        };

        map.on("locationfound", handleLocationFound);

        map.on("locationerror", handleLocationError);

        //--------------------------------------------------
        // CLEANUP
        //--------------------------------------------------

        return () => {

            map.off("locationfound", handleLocationFound);

            map.off("locationerror", handleLocationError);

            if (locateControlRef.current) {

                locateControlRef.current.remove();

                locateControlRef.current = null;

            }

            if (markerRef.current) {

                markerRef.current.remove();

                markerRef.current = null;

            }

            if (circleRef.current) {

                circleRef.current.remove();

                circleRef.current = null;

            }

        };

    }, [map, setGpsLocation]);

    return null;

}