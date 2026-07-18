export default function ForestFilter({

    filters,

    setFilters,

    forestTypes = [],

    regions = [],

    prefectures = []

}) {

    function handleChange(e) {

        const { name, value } = e.target;

        setFilters(prev => ({

            ...prev,

            [name]: value

        }));

    }

    function resetFilters() {

        setFilters({

            forest_type: "",

            region: "",

            prefecture: "",

            search: ""

        });

    }

    return (

        <div className="forest-filter">

            <h2>

                Forest Filters

            </h2>

            {/* ==========================
                FOREST TYPE
            ========================== */}

            <div className="filter-group">

                <label>

                    Forest Type

                </label>

                <select

                    name="forest_type"

                    value={filters.forest_type}

                    onChange={handleChange}

                >

                    <option value="">

                        All Forest Types

                    </option>

                    {

                        forestTypes.map(type => (

                            <option

                                key={type}

                                value={type}

                            >

                                {type}

                            </option>

                        ))

                    }

                </select>

            </div>

            {/* ==========================
                REGION
            ========================== */}

            <div className="filter-group">

                <label>

                    Region

                </label>

                <select

                    name="region"

                    value={filters.region}

                    onChange={handleChange}

                >

                    <option value="">

                        All Regions

                    </option>

                    {

                        regions.map(region => (

                            <option

                                key={region}

                                value={region}

                            >

                                {region}

                            </option>

                        ))

                    }

                </select>

            </div>

            {/* ==========================
                PREFECTURE
            ========================== */}

            <div className="filter-group">

                <label>

                    Prefecture

                </label>

                <select

                    name="prefecture"

                    value={filters.prefecture}

                    onChange={handleChange}

                >

                    <option value="">

                        All Prefectures

                    </option>

                    {

                        prefectures.map(prefecture => (

                            <option

                                key={prefecture}

                                value={prefecture}

                            >

                                {prefecture}

                            </option>

                        ))

                    }

                </select>

            </div>

            {/* ==========================
                SEARCH
            ========================== */}

            <div className="filter-group">

                <label>

                    Search Forest

                </label>

                <input

                    type="text"

                    name="search"

                    placeholder="Forest name..."

                    value={filters.search}

                    onChange={handleChange}

                />

            </div>

            {/* ==========================
                RESET
            ========================== */}

            <button

                type="button"

                className="btn btn-secondary"

                style={{

                    width: "100%",

                    marginTop: "15px"

                }}

                onClick={resetFilters}

            >

                Reset Filters

            </button>

        </div>

    );

}