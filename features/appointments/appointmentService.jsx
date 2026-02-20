import axios from "../../core/axiosConfig";

export const schedule = data => axios.post("/appointments", data);

export const cancelAppointment = (id, reason) =>
  axios.post(`/appointments/${id}/cancel`, { reason });

export const getVetAppointments = () =>
  axios.get("/appointments/my");

export const getVets = () => axios.get("/appointments/vets");

export const getPatientsByVet = (vetId) =>
  axios.get(`/appointments/patients/${vetId}`);