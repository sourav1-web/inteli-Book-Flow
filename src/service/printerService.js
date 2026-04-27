import axiosInstance from "./AxiosInsatnce"

const printerBaseUrl='/api/printers/'
export const getPrinterListApi=(param)=>{
    const fparam=new URLSearchParams(param).toString()
    return axiosInstance.get(`${printerBaseUrl}?${fparam}`)
}

export const createPrinterApi=(data)=>{
    return axiosInstance.post(printerBaseUrl,data)
}

export const updatePrinterApi=(id,data)=>{
    return axiosInstance.put(`${printerBaseUrl}${id}/`,data)
}

export const deletePrinterApi=(id)=>{
    return axiosInstance.delete(`${printerBaseUrl}${id}/`)
}
