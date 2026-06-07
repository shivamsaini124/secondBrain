import axios from "axios";
import { v1API_URL } from "../config";

interface requestTagsOutput{
    tags?: string[]
}

const requestTags: () => Promise<requestTagsOutput> = async () => {
    try{
        const response = await axios.get(`${v1API_URL}/tags`, {
            headers:{
                "Authorization": localStorage.getItem("token")
            }
        })

        return {tags: response.data.tags};
    }
    catch(err){
        return{};
    }
}


export default requestTags;