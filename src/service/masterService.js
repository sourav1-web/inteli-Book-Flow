import axiosInstance from "./AxiosInsatnce"

//binding master service
const bindingBaseUrl='/api/binding-masters/'
export const getBindingListApi=(param)=>{
    const fparam=new URLSearchParams(param).toString()
    return axiosInstance.get(`${bindingBaseUrl}?${fparam}`)
}

export const createBindingApi=(data)=>{
    return axiosInstance.post(bindingBaseUrl,data)
}

export const updateBindingApi=(id,data)=>{
    return axiosInstance.put(`${bindingBaseUrl}${id}/`,data)
}

export const deleteBindingApi=(id)=>{
    return axiosInstance.delete(`${bindingBaseUrl}${id}/`)
}

//department master service
const departmentBaseUrl='/api/departments/'
export const getDepartmentListApi=(param)=>{
    const fparam=new URLSearchParams(param).toString()
    return axiosInstance.get(`${departmentBaseUrl}?${fparam}`)
}

export const createDepartmentApi=(data)=>{
    return axiosInstance.post(departmentBaseUrl,data)
}

export const updateDepartmentApi=(id,data)=>{
    return axiosInstance.patch(`${departmentBaseUrl}${id}/`,data)
}

export const deleteDepartmentApi=(id)=>{
    return axiosInstance.delete(`${departmentBaseUrl}${id}/`)
}

//session master service
const sessionBaseUrl='/api/sessions/'
export const getSessionListApi=(param)=>{
    const fparam=new URLSearchParams(param).toString()
    return axiosInstance.get(`${sessionBaseUrl}?${fparam}`)
}

export const createSessionApi=(data)=>{
    return axiosInstance.post(sessionBaseUrl,data)
}

export const updateSessionApi=(id,data)=>{
    return axiosInstance.put(`${sessionBaseUrl}${id}/`,data)
}

export const deleteSessionApi=(id)=>{
    return axiosInstance.delete(`${sessionBaseUrl}${id}/`)
}

//bookTitle master service
const bookTitleBaseUrl='/api/book-title-masters/'
export const getBookTitleListApi=(param)=>{
    const fparam=new URLSearchParams(param).toString()
    return axiosInstance.get(`${bookTitleBaseUrl}?${fparam}`)
}

export const createBookTitleApi=(data)=>{
    return axiosInstance.post(bookTitleBaseUrl,data)
}

export const updateBookTitleApi=(id,data)=>{
    return axiosInstance.put(`${bookTitleBaseUrl}${id}/`,data)
}

export const deleteBookTitleApi=(id)=>{
    return axiosInstance.delete(`${bookTitleBaseUrl}${id}/`)
}

//bookSize master service
const bookSizeBaseUrl='/api/book-size-masters/'
export const getBookSizeListApi=(param)=>{
    const fparam=new URLSearchParams(param).toString()
    return axiosInstance.get(`${bookSizeBaseUrl}?${fparam}`)
}

export const createBookSizeApi=(data)=>{
    return axiosInstance.post(bookSizeBaseUrl,data)
}

export const updateBookSizeApi=(id,data)=>{
    return axiosInstance.put(`${bookSizeBaseUrl}${id}/`,data)
}

export const deleteBookSizeApi=(id)=>{
    return axiosInstance.delete(`${bookSizeBaseUrl}${id}/`)
}

//bookFormat master service
const bookFormatBaseUrl='/api/format-masters/'
export const getBookFormatListApi=(param)=>{
    const fparam=new URLSearchParams(param).toString()
    return axiosInstance.get(`${bookFormatBaseUrl}?${fparam}`)
}

export const createBookFormatApi=(data)=>{
    return axiosInstance.post(bookFormatBaseUrl,data)
}

export const updateBookFormatApi=(id,data)=>{
    return axiosInstance.put(`${bookFormatBaseUrl}${id}/`,data)
}

export const deleteBookFormatApi=(id)=>{
    return axiosInstance.delete(`${bookFormatBaseUrl}${id}/`)
}

//bookColor master service
const bookColorBaseUrl='/api/colour-profile-masters/'
export const getBookColorListApi=(param)=>{
    const fparam=new URLSearchParams(param).toString()
    return axiosInstance.get(`${bookColorBaseUrl}?${fparam}`)
}

export const createBookColorApi=(data)=>{
    return axiosInstance.post(bookColorBaseUrl,data)
}

export const updateBookColorApi=(id,data)=>{
    return axiosInstance.put(`${bookColorBaseUrl}${id}/`,data)
}

export const deleteBookColorApi=(id)=>{
    return axiosInstance.delete(`${bookColorBaseUrl}${id}/`)
}

//subject master service
const subjectBaseUrl='/api/subject-masters/'
export const getSubjectListApi=(param)=>{
    const fparam=new URLSearchParams(param).toString()
    return axiosInstance.get(`${subjectBaseUrl}?${fparam}`)
}

export const createSubjectApi=(data)=>{
    return axiosInstance.post(subjectBaseUrl,data)
}

export const updateSubjectApi=(id,data)=>{
    return axiosInstance.put(`${subjectBaseUrl}${id}/`,data)
}

export const deleteSubjectApi=(id)=>{
    return axiosInstance.delete(`${subjectBaseUrl}${id}/`)
}

//class master service
const classBaseUrl='/api/class-masters/'
export const getClassListApi=(param)=>{
    const fparam=new URLSearchParams(param).toString()
    return axiosInstance.get(`${classBaseUrl}?${fparam}`)
}

export const createClassApi=(data)=>{
    return axiosInstance.post(classBaseUrl,data)
}

export const updateClassApi=(id,data)=>{
    return axiosInstance.put(`${classBaseUrl}${id}/`,data)
}

export const deleteClassApi=(id)=>{
    return axiosInstance.delete(`${classBaseUrl}${id}/`)
}

//material service
const materialBaseUrl='/api/materials/'
export const getMaterialListApi=(param)=>{
    const fparam=new URLSearchParams(param).toString()
    return axiosInstance.get(`${materialBaseUrl}?${fparam}`)
}

export const createMaterialApi=(data)=>{
    return axiosInstance.post(materialBaseUrl,data)
}

export const updateMaterialApi=(id,data)=>{
    return axiosInstance.put(`${materialBaseUrl}${id}/`,data)
}

export const deleteMaterialApi=(id)=>{
    return axiosInstance.delete(`${materialBaseUrl}${id}/`)
}

//user service
const userBaseUrl='/api/users/'
export const getUserListApi=(param)=>{
    const fparam=new URLSearchParams(param).toString()
    return axiosInstance.get(`${userBaseUrl}?${fparam}`)
}

export const createUserApi=(data)=>{
    return axiosInstance.post(userBaseUrl,data)
}

export const updateUserApi=(id,data)=>{
    return axiosInstance.put(`${userBaseUrl}${id}/`,data)
}

export const deleteUserApi=(id)=>{
    return axiosInstance.delete(`${userBaseUrl}${id}/`)
}

//book service
const bookBaseUrl='/api/books/'
export const getBookListApi=(param)=>{
    const fparam=new URLSearchParams(param).toString()
    return axiosInstance.get(`${bookBaseUrl}?${fparam}`)
}

export const createBookApi=(data)=>{
    return axiosInstance.post(bookBaseUrl,data)
}

export const updateBookApi=(id,data)=>{
    return axiosInstance.put(`${bookBaseUrl}${id}/`,data)
}

export const deleteBookApi=(id)=>{
    return axiosInstance.delete(`${bookBaseUrl}${id}/`)
}

//rate card service
const rateCardBaseUrl='/api/rate-cards/'
export const getRateCardListApi=(param)=>{
    const fparam=new URLSearchParams(param).toString()
    return axiosInstance.get(`${rateCardBaseUrl}?${fparam}`)
}

export const createRateCardApi=(data)=>{
    return axiosInstance.post(rateCardBaseUrl,data)
}

export const updateRateCardApi=(id,data)=>{
    return axiosInstance.put(`${rateCardBaseUrl}${id}/`,data)
}

export const deleteRateCardApi=(id)=>{
    return axiosInstance.delete(`${rateCardBaseUrl}${id}/`)
}
