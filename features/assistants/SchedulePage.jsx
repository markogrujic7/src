import React, { useEffect, useState } from "react";
import { schedule, getVets, getPatientsByVet } from "../appointments/appointmentService";

const SchedulePage = () => {
  const [vets, setVets] = useState([]);
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    vetId: "",
    patientId: "",
    dateTime: ""
  });

  useEffect(() => {
    loadVets();
  }, []);

  const loadVets = async () => {
    const res = await getVets();
    setVets(res.data);
  };

  const loadPatients = async (vetId) => {
    const res = await getPatientsByVet(vetId);
    setPatients(res.data);
  };

  const changeVet = (e) => {
    const vetId = e.target.value;
    setForm({ ...form, vetId, patientId: "" });
    loadPatients(vetId);
  };

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    await schedule(form);
    alert("Zakazano");
  };

  return (
    <div className="container">
      <h2>Zakazivanje pregleda</h2>

      <div className="card">

        <label>Veterinar</label>
        <select name="vetId" value={form.vetId} onChange={changeVet}>
          <option value="">Izaberite</option>
          {vets.map(v => (
            <option key={v.id} value={v.id}>
              {v.name}
            </option>
          ))}
        </select>

        <label>Pacijent</label>
        <select name="patientId" value={form.patientId} onChange={change}>
          <option value="">Izaberite</option>
          {patients.map(p => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <label>Datum i vreme</label>
        <input
          type="datetime-local"
          name="dateTime"
          onChange={change}
        />

        <button className="btn btn-success" onClick={submit}>
          Zakaži
        </button>
      </div>
    </div>
  );
};

export default SchedulePage;