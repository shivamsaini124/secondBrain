import axios from "axios";
import {AxiosError} from "axios";
import {v1API_URL} from "../config";


export const signup: (username: string, password: string) => Promise<boolean> = async (username, password) => {
    try{
        const result = await axios.post(`${v1API_URL}/signup`, {
                username,
                password
        })
        alert(result.data.message);
        return true;
    }
    catch(err){
        if(err instanceof AxiosError){
            if(err.response?.status == 403){
                alert("Username already exists");
            }
            else if(err.response?.status == 400 || err.response?.status == 500){
                alert(err.response.data.message);
            }
            else{
                alert("Unexpected error occured, try again")
            }
        }
        return false;
    }    

    
}

export const signin: (username: string, password: string) => Promise<string> = async (username, password) => {
    try{
        const result = await axios.post(`${v1API_URL}/signin`, {
                username,
                password
        })
        alert(result.data.message);
        return result.data.token;
    }
    catch(err){
        if(err instanceof AxiosError){
            if(err.response?.status == 401 || err.response?.status == 400 || err.response?.status == 500){
                alert(err.response.data.message);
            }
            else{
                alert("Unexpected error occured, try again")
            }
        }
        return null;
    }    

    
}