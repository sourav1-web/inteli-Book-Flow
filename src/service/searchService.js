import axiosInstance from "./AxiosInsatnce";

export const searchDepartmentApi = () => {
  return axiosInstance.get("/api/departments/search/");
};

export const searchSessionApi = () => {
  return axiosInstance.get("/api/sessions/search/");
};

export const searchBookTitleApi = () => {
  return axiosInstance.get("/api/book-titles/search/");
};

export const searchClassMasterApi = () => {
  return axiosInstance.get("/api/classes/search/");
};

export const searchSubjectMasterApi = () => {
  return axiosInstance.get("/api/subjects/search/");
};

export const searchBindingMasterApi = () => {
  return axiosInstance.get("/api/bindings/search/");
};

export const searchBookSizeApi = () => {
  return axiosInstance.get("/api/sizes/search/");
};

export const searchFormatMasterApi = () => {
  return axiosInstance.get("/api/formats/search/");
};

export const searchColourProfileApi = () => {
  return axiosInstance.get("/api/colours/search/");
};

export const searchPrinterApi = () => {
  return axiosInstance.get("/api/printers/search/");
};

export const searchMaterialApi = () => {
  return axiosInstance.get("/api/materials/search/");
};

export const searchRateCardApi = () => {
  return axiosInstance.get("/api/rate-cards/search/");
};

export const searchBookApi = () => {
  return axiosInstance.get("/api/books/search/");
};

export const searchPrinterUsersApi = () => {
  return axiosInstance.get("/api/printers/users/search/");
};
