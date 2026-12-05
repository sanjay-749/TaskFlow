import axios from 'axios';
const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'/api',withCredentials:true,headers:{'Content-Type':'application/json'}});
api.interceptors.response.use(r=>r,e=>Promise.reject(new Error(e.response?.data?.message||e.message||'Network error.')));export default api;
