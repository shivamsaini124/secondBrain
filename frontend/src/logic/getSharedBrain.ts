import axios, { AxiosError } from "axios";
import { v1API_URL } from "../config"
import { useGlobalStore } from "../store/global"

export const getSharedBrain: (hash: string) => Promise<boolean> = async(hash) => {
    const setBrain = useGlobalStore.getState().setBrain;
    try{
        const response = await axios.get(`${v1API_URL}/brain/${hash}`, {
            headers: {
                "Authorization": localStorage.getItem("token")
            }
        })

        console.log(response.data);
        setBrain({content: response.data.content, user: response.data.user});
        return true;
    }
    catch(err){
        if(err instanceof AxiosError){
            alert(err.response?.data.message);
        }
        return false;
    }
}