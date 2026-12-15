import axiosInstance from "./axiosInstance";

const axiosServices=async (httpMethod,url,reqBody)=>{

    try{

      const response=await axiosInstance({
          method:httpMethod,
        url,
        data:reqBody
      })
return response


    }

    catch(error){
        console.log(error);
        return error
        
    }
}
export default axiosServices