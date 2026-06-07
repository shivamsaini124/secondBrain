import axios, { AxiosError } from "axios";
import { v1API_URL } from "../config"

export const sharebrain: () => Promise<boolean> = async() => {
    try{
        const response = await axios.post(`${v1API_URL}/brain/share`, {
            share: true
        }, {
            headers: {
                "Authorization": localStorage.getItem("token")
            }
        })

        navigator.clipboard.writeText(`${window.location.origin}/share/${response.data.hash}`);
        alert("Link to your brain is copied to your clipboard");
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