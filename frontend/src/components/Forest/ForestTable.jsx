import { useEffect, useMemo, useState } from "react";

import {

    getForests,

    deleteForest

} from "../../services/forestService";

export default function ForestTable({

    refresh,

    onSelect

}) {

    const [forests, setForests] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");





    /*************************************************
     * LOAD FORESTS
     *************************************************/

    useEffect(() => {

        loadForests();

    }, [refresh]);

    async function loadForests() {

        try {

            setLoading(true);

            const res = await getForests();

            setForests(res.data.features || []);

        }

        catch (err) {

            console.error(err);

        }

        finally {

            setLoading(false);

        }

    }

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

            loadForests();

        }

        catch (err) {

            console.error(err);

            alert("Unable to delete forest.");

        }

    }

    /*************************************************
     * SEARCH
     *************************************************/

    const filtered = useMemo(() => {

        const q = search.toLowerCase();

        return forests.filter(f => {

            const p = f.properties;

            return (

                p.name?.toLowerCase().includes(q) ||

                p.region?.toLowerCase().includes(q) ||

                p.prefecture?.toLowerCase().includes(q) ||

                p.commune?.toLowerCase().includes(q) ||

                p.village?.toLowerCase().includes(q)

            );

        });

    }, [search, forests]);

    /*************************************************
     * UI
     *************************************************/

    return (

        <div className="forest-table">

            <h2>

                Forest Database

            </h2>


            {/* Display total and filtered counts */}


            <p>

                Total Forests: <b>{forests.length}</b>

            </p>

            <p>

                Filtered: <b>{filtered.length}</b>

            </p>

            {/* ===============================

                SEARCH

            ================================ */} 

            <input

                type="text"

                placeholder="Search forest..."

                value={search}

                onChange={(e) =>

                    setSearch(e.target.value)

                }

                style={{

                    width: "100%",

                    padding: "10px",

                    marginBottom: "15px"

                }}

            />

            {

                loading && (

                    <p>

                        Loading forests...

                    </p>

                )

            }

            {

                !loading && filtered.length === 0 && (

                    <p>

                        No forests found.

                    </p>

                )

            }

            {

                filtered.map(feature => {

                    const p = feature.properties;

                    return (

                        <div

                            key={p.id}

                            className="forest-card"

                            style={{

                                border: "1px solid #ddd",

                                borderRadius: "8px",

                                padding: "12px",

                                marginBottom: "12px",

                                background: "#fff"

                            }}

                        >

                            <h3>

                                {p.name}

                            </h3>

                            <p>

                                <b>Type:</b>

                                {" "}

                                {p.forest_type}

                            </p>

                            <p>

                                <b>Region:</b>

                                {" "}

                                {p.region}

                            </p>

                            <p>

                                <b>Prefecture:</b>

                                {" "}

                                {p.prefecture}

                            </p>

                            <div

                                style={{

                                    display: "flex",

                                    gap: "10px",

                                    marginTop: "10px"

                                }}

                            >

                                <button

                                    className="btn btn-primary"

                                    onClick={() =>

                                        onSelect(feature)

                                    }

                                >

                                    Edit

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