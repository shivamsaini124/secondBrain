import axios, { AxiosError } from "axios";
import { v1API_URL } from "../config"
import { useGlobalStore } from "../store/global"

export const getContents = async() => {
    const setContent = useGlobalStore.getState().setContent;
    try{
        const response = await axios.get(`${v1API_URL}/content`, {
            headers: {
                "Authorization": localStorage.getItem("token")
            }
        })

        setContent(response.data.content);
    }
    catch(err){
        if(err instanceof AxiosError){
            alert(err.response?.data.message);
        }
    }
}