import React, { useEffect, useState } from "react";
import { getPatients, addPatient, updatePatient, deletePatient } from "./patientService";
import PatientForm from "./PatientForm";

const PatientsPage = () => {
  const [patients, setPatients] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    const res = await getPatients();
    setPatients(res.data);
  };

  useEffect(()=>{ load(); },[]);

  const add = async data => {
    await addPatient(data);
    load();
  };

  const update = async data => {
    await updatePatient(editing.id, data);
    setEditing(null);
    load();
  };

  const remove = async id => {
    await deletePatient(id);
    load();
  };

  return (
    <div className="container">
      <h2>Pacijenti</h2>

      <PatientForm onSubmit={editing ? update : add} initial={editing}/>

      <table className="card" style={{marginTop:20}}>
        <thead>
          <tr>
            <th>Ime</th>
            <th>Vrsta</th>
            <th>Vlasnik</th>
            <th>Veterinar</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(patients) && patients.map(p=>(
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.species?.name}</td>
              <td>{p.owner?.name} {p.owner?.surname}</td>
              <td>{p.vet?.name} {p.vet?.surname}</td>
              <td>
                <button className="btn btn-primary" onClick={()=>setEditing(p)}>Edit</button>
                <button className="btn btn-danger" onClick={()=>remove(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientsPage;