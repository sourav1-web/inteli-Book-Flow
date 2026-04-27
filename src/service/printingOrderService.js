import axiosInstance from "./AxiosInsatnce"

const printingOrderBaseUrl='/api/print-orders/'
export const getPrintingOrderListApi=(param)=>{
    const fparam=new URLSearchParams(param).toString()
    return axiosInstance.get(`${printingOrderBaseUrl}?${fparam}`)
}

export const createPrintingOrderApi=(data)=>{
    return axiosInstance.post(printingOrderBaseUrl,data)
}

export const updatePrintingOrderApi=(id,data)=>{
    return axiosInstance.put(`${printingOrderBaseUrl}${id}/`,data)
}

export const deletePrintingOrderApi=(id)=>{
    return axiosInstance.delete(`${printingOrderBaseUrl}${id}/`)
}
