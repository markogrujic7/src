import axios from 'axios';

export const getPatients = () => axios.get("/patients");
export const addPatient = (data) => axios.post("/patients", data);
export const updatePatient = (id, data) => axios.put(`/patients/${id}`, data);
export const deletePatient = (id) => axios.delete(`/patients/${id}`);