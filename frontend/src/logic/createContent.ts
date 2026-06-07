import axios, { AxiosError } from "axios";
import { v1API_URL } from "../config";

export const createContent: (
    title: string,
    linkOrText: string,
    type: string,
    tags: string[]
) => Promise<boolean> = async (title, linkOrText, type, tags) => {
    try {
        const response = await axios.post(`${v1API_URL}/content`, { title, link: linkOrText, type, tags }, {
            headers: {
                "Authorization": localStorage.getItem("token")
            }
        })

        alert(response.data.message);
        return true;
    }
    catch (err) {
        if (err instanceof AxiosError) {
            if (err.response?.status == 400 || err.response?.status == 500) {
                alert(err.response.data.message);
            }
        }
        return false;
    }
}