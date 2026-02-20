import React, { useState } from "react";

const PatientForm = ({ onSubmit, initial }) => {
  const [form, setForm] = useState(
    initial || { name:"", birthDate:"", speciesId:1, ownerUsername:"", vetId:"" }
  );

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="card">
      <h3>{initial ? "Izmena pacijenta" : "Novi pacijent"}</h3>

      <input name="name" placeholder="Ime ljubimca" value={form.name} onChange={change}/>
      <input type="date" name="birthDate" value={form.birthDate} onChange={change}/>
      <input name="speciesId" placeholder="Vrsta ID" value={form.speciesId} onChange={change}/>
      
      {!initial && (
        <input name="ownerUsername" placeholder="Vlasnik username" value={form.ownerUsername} onChange={change}/>
      )}

      <input name="vetId" placeholder="Veterinar ID" value={form.vetId} onChange={change}/>

      <button className="btn btn-success" onClick={()=>onSubmit(form)}>
        Sačuvaj
      </button>
    </div>
  );
};

export default PatientForm;