export const  getProducts = async ()=>{
    const data = fetch('https://dummyjson.com/products')
    .then(res => res.json())
    .then(res=>res['products']);
  
   return data;
}

