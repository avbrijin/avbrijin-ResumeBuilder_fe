import { BaseUrl } from "./BaseUrl";
import commonApi from "./CommonApi";

export const addResume = async (reqBody) => {
  console.log(reqBody);
  return await commonApi("post", `${BaseUrl}/resumeDatas`, reqBody);
};


export const getResume =async()=>{
    return await commonApi("get", `${BaseUrl}/resumeDatas`,"")
}


export const deleteResume=async(id)=>{

    return await commonApi("delete" ,`${BaseUrl}/resumeDatas/${id}`,{})
}

export const editResume =async(id,reqBody)=>{
return await commonApi("put" ,`${BaseUrl}/resumeDatas/${id}`,reqBody)
}