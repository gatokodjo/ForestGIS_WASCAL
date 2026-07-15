import { useRef } from "react";

export default function ImageUploader({

    files = [],

    onChange

}) {

    const inputRef = useRef(null);

    function chooseFiles() {

        inputRef.current.click();

    }

    function handleSelect(e) {

        const selected = Array.from(e.target.files);

        if (!selected.length) return;

        onChange([...files, ...selected]);

    }

    function removeImage(index) {

        const updated = files.filter((_, i) => i !== index);

        onChange(updated);

    }

    return (

        <div className="image-uploader">

            <input

                ref={inputRef}

                type="file"

                accept="image/*"

                multiple

                hidden

                onChange={handleSelect}

            />

            <button

                type="button"

                className="btn btn-primary"

                onClick={chooseFiles}

            >

                📷 Select Images

            </button>

            {

                files.length > 0 && (

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fill,minmax(150px,1fr))",
                            gap: "15px",
                            marginTop: "20px"
                        }}
                    >

                        {

                            files.map((file, index) => {

                                const src =
                                    file instanceof File
                                        ? URL.createObjectURL(file)
                                        : file;

                                return (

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

                                            src={src}

                                            alt="Forest"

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
                                                    marginBottom: "8px",
                                                    wordBreak: "break-word"
                                                }}
                                            >

                                                {

                                                    file.name ||

                                                    file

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

                                );

                            })

                        }

                    </div>

                )

            }

        </div>

    );

}