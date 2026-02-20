import React,{useState} from "react";
import axios from "../../core/axiosConfig";

const ReportForm = ({appointmentId})=>{
  const [weight,setWeight]=useState("");
  const [notes,setNotes]=useState("");

  const submit=async()=>{
    await axios.post("/reports",{appointmentId,weight,notes});
    alert("Sačuvan izveštaj");
  };

  return(
    <div className="card">
      <h4>Izveštaj</h4>
      <input placeholder="Kilaža" value={weight} onChange={e=>setWeight(e.target.value)}/>
      <input placeholder="Napomena" value={notes} onChange={e=>setNotes(e.target.value)}/>
      <button className="btn btn-success" onClick={submit}>Sačuvaj</button>
    </div>
  );
};

export default ReportForm;