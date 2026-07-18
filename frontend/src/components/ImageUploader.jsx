import { useRef, useState } from "react";
import axios from "axios";

export default function ImageUploader({

    files = [],

    onChange

}) {

    const inputRef = useRef(null);

    const [uploading, setUploading] = useState(false);

    const [progress, setProgress] = useState(0);

    function chooseFiles() {

        inputRef.current.click();

    }

    async function handleSelect(e) {

        const selected = Array.from(e.target.files);

        if (!selected.length) return;

        const formData = new FormData();

        selected.forEach(file => {

            formData.append("photos", file);

        });

        try {

            setUploading(true);

            setProgress(0);

            const res = await axios.post(

                "http://localhost:3000/upload",

                formData,

                {

                    headers: {

                        "Content-Type": "multipart/form-data"

                    },

                    onUploadProgress(event) {

                        if (!event.total) return;

                        setProgress(

                            Math.round(

                                (event.loaded * 100) /

                                event.total

                            )

                        );

                    }

                }

            );

            const uploadedImages = res.data.files.map(

                file =>

                    `http://localhost:3000${file.path}`

            );

            onChange([

                ...files,

                ...uploadedImages

            ]);

        }

        catch (err) {

            console.error(err);

            alert("Image upload failed.");

        }

        finally {

            setUploading(false);

            setProgress(0);

            e.target.value = "";

        }

    }

    function removeImage(index) {

        onChange(

            files.filter((_, i) => i !== index)

        );

    }

    return (

        <div className="image-uploader">

            <button

                type="button"

                className="btn btn-primary"

                onClick={chooseFiles}

                disabled={uploading}

            >

                {uploading

                    ? "Uploading..."

                    : "📷 Select Images"}

            </button>

            <input

                ref={inputRef}

                hidden

                multiple

                type="file"

                accept="image/*"

                onChange={handleSelect}

            />

            {

                uploading && (

                    <div
                        style={{
                            marginTop: 15
                        }}
                    >

                        <div>

                            Uploading...

                            {" "}

                            {progress}%

                        </div>

                        <progress

                            value={progress}

                            max="100"

                            style={{

                                width: "100%",

                                height: "18px"

                            }}

                        />

                    </div>

                )

            }

            {

                files.length > 0 && (

                    <div

                        style={{

                            display: "grid",

                            gridTemplateColumns:
                                "repeat(auto-fill,minmax(160px,1fr))",

                            gap: "15px",

                            marginTop: "20px"

                        }}

                    >

                        {

                            files.map((image, index) => (

                                <div

                                    key={index}

                                    style={{

                                        border: "1px solid #ddd",

                                        borderRadius: "8px",

                                        overflow: "hidden",

                                        background: "#fff"

                                    }}

                                >

                                    <img

                                        src={image}

                                        alt={`Forest ${index}`}

                                        style={{

                                            width: "100%",

                                            height: "150px",

                                            objectFit: "cover"

                                        }}

                                    />

                                    <div

                                        style={{

                                            padding: "10px"

                                        }}

                                    >

                                        <div

                                            style={{

                                                fontSize: "12px",

                                                wordBreak: "break-word",

                                                marginBottom: "10px"

                                            }}

                                        >

                                            {

                                                image

                                                    .split("/")

                                                    .pop()

                                            }

                                        </div>

                                        <button

                                            type="button"

                                            className="btn btn-danger"

                                            style={{

                                                width: "100%"

                                            }}

                                            onClick={() =>

                                                removeImage(index)

                                            }

                                        >

                                            Remove

                                        </button>

                                    </div>

                                </div>

                            ))

                        }

                    </div>

                )

            }

        </div>

    );

}