import api from "./api";

/*****************************************************
 * GET ALL FORESTS
 *****************************************************/
export const getForests = () => {

    return api.get("/forests");

};

/*****************************************************
 * GET ONE FOREST
 *****************************************************/
export const getForest = (id) => {

    return api.get(`/forests/${id}`);

};

/*****************************************************
 * ADD FOREST
 *****************************************************/
export const addForest = (data, token) => {

    return api.post(

        "/forests",

        data,

        {

            headers: {

                Authorization: token

            }

        }

    );

};

/*****************************************************
 * UPDATE FOREST
 *****************************************************/
export const updateForest = (id, data, token) => {

    return api.put(

        `/forests/${id}`,

        data,

        {

            headers: {

                Authorization: token

            }

        }

    );

};

/*****************************************************
 * DELETE FOREST
 *****************************************************/
export const deleteForest = (id, token) => {

    return api.delete(

        `/forests/${id}`,

        {

            headers: {

                Authorization: token

            }

        }

    );

};

/*****************************************************
 * UPLOAD PHOTO
 *****************************************************/
export const uploadPhoto = (formData, token) => {

    return api.post(

        "/upload",

        formData,

        {

            headers: {

                Authorization: token,

                "Content-Type": "multipart/form-data"

            }

        }

    );

};

/*****************************************************
 * SEARCH FORESTS
 *****************************************************/
export const searchForests = (keyword) => {

    return api.get(

        `/forests?search=${encodeURIComponent(keyword)}`

    );

};

/*****************************************************
 * GET FORESTS BY TYPE
 *****************************************************/
export const getForestsByType = (type) => {

    return api.get(

        `/forests?type=${encodeURIComponent(type)}`

    );

};

/*****************************************************
 * GET FORESTS BY REGION
 *****************************************************/
export const getForestsByRegion = (region) => {

    return api.get(

        `/forests?region=${encodeURIComponent(region)}`

    );

};