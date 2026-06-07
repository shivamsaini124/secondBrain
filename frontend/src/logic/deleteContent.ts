import axios, { AxiosError } from "axios";
import { v1API_URL } from "../config"

export const deleteContents: (contentId: string) => Promise<boolean> = async(contentId) => {
    try{
        await axios.delete(`${v1API_URL}/content/${contentId}`, {
            headers: {
                "Authorization": localStorage.getItem("token")
            }
        })

        return true;

    }
    catch(err){
        if(err instanceof AxiosError){
            alert(err.response?.data.message);
        }
        else{
            alert("Unexpected Error Occured !!");
        }
        return false;
    }
}