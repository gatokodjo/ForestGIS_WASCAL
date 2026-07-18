import { useMemo } from "react";

import { deleteForest } from "../../services/forestService";

export default function ForestTable({

    forests = [],

    filters,

    onSelect,

    refresh

}) {

    /*************************************************
     * DELETE
     *************************************************/

    async function removeForest(id) {

        const ok = window.confirm(

            "Delete this forest?"

        );

        if (!ok) return;

        try {

            await deleteForest(

                id,

                localStorage.getItem("token")

            );

            refresh?.();

        }

        catch (err) {

            console.error(err);

            alert("Unable to delete forest.");

        }

    }

    /*************************************************
     * FILTERS
     *************************************************/

    const filtered = useMemo(() => {

        return forests.filter(feature => {

            const p = feature.properties;

            const search = filters.search.toLowerCase();

            const matchSearch =

                search === "" ||

                p.name?.toLowerCase().includes(search) ||

                p.region?.toLowerCase().includes(search) ||

                p.prefecture?.toLowerCase().includes(search) ||

                p.commune?.toLowerCase().includes(search) ||

                p.village?.toLowerCase().includes(search);

            const matchType =

                filters.forest_type === "" ||

                p.forest_type === filters.forest_type;

            const matchRegion =

                filters.region === "" ||

                p.region === filters.region;

            const matchPrefecture =

                filters.prefecture === "" ||

                p.prefecture === filters.prefecture;

            return (

                matchSearch &&

                matchType &&

                matchRegion &&

                matchPrefecture

            );

        });

    }, [forests, filters]);

    /*************************************************
     * UI
     *************************************************/

    return (

        <div className="forest-table">

            <h2>

                Forest Database

            </h2>

            <div

                style={{

                    background: "#f4f4f4",

                    padding: "10px",

                    borderRadius: "8px",

                    marginBottom: "15px",

                    fontSize: "14px"

                }}

            >

                <b>

                    Showing {filtered.length}

                </b>

                {" "}of{" "}

                <b>

                    {forests.length}

                </b>

                {" "}forests

            </div>

            {

                filtered.length === 0 && (

                    <p>

                        No forests match the current filters.

                    </p>

                )

            }

            {

                filtered.map(feature => {

                    const p = feature.properties;

                    const image =

                        p.photos?.length

                            ? `http://localhost:3000${p.photos[0]}`

                            : null;

                    return (

                        <div

                            key={p.id}

                            className="forest-card"

                            style={{

                                border: "1px solid #ddd",

                                borderRadius: "10px",

                                padding: "12px",

                                marginBottom: "15px",

                                background: "#fff"

                            }}

                        >

                            {

                                image && (

                                    <img

                                        src={image}

                                        alt={p.name}

                                        style={{

                                            width: "100%",

                                            height: "150px",

                                            objectFit: "cover",

                                            borderRadius: "8px",

                                            marginBottom: "10px"

                                        }}

                                    />

                                )

                            }

                            <h3>

                                {p.name}

                            </h3>

                            <p>

                                <b>Type:</b>{" "}

                                {p.forest_type}

                            </p>

                            <p>

                                <b>Region:</b>{" "}

                                {p.region}

                            </p>

                            <p>

                                <b>Prefecture:</b>{" "}

                                {p.prefecture}

                            </p>

                            <p>

                                <b>Village:</b>{" "}

                                {p.village}

                            </p>

                            <div

                                style={{

                                    display: "flex",

                                    gap: "10px",

                                    marginTop: "15px"

                                }}

                            >

                                <button

                                    className="btn btn-primary"

                                    onClick={() =>

                                        onSelect(feature)

                                    }

                                >

                                    View / Edit

                                </button>

                                <button

                                    className="btn btn-danger"

                                    onClick={() =>

                                        removeForest(p.id)

                                    }

                                >

                                    Delete

                                </button>

                            </div>

                        </div>

                    );

                })

            }

        </div>

    );

}