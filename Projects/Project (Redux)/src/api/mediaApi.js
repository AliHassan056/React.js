import axios from "axios";

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY; 

const GIF_KEY= import.meta.env.VITE_GIFS_KEY;
export async function getImage(query , page=1,per_page=20){
    const res = await axios.get('https://api.unsplash.com/search/photos',{
        params : {query,page,per_page},
        headers: {Authorization:`Client-ID ${UNSPLASH_KEY}`}
    });
    return res;
}


export async function getGIFS(query , page=1, per_page=20){
const GIF_KEY= import.meta.env.VITE_GIFS_KEY;
    const res = await  axios.get(`https://api.klipy.com/api/v1/${GIF_KEY}/gifs/search`,{
        params:{q:query ,page,per_page},
        
    })

    return res;
}

