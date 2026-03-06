import API from "./axiosConfig";

export const loginUser = (data) => {
  return API.post("/login", data);
};

export const signupUser = (data) => {
  return API.post("/signup", data);
};