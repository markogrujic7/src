import React,{useEffect,useState} from "react";
import { getVetAppointments, cancelAppointment } from "./appointmentService";
import ReportForm from "../reports/reportForm"

const VetAppointmentsPage = ()=>{
  const [apps,setApps]=useState([]);

  const load=async()=>{
    const res=await getVetAppointments();
    setApps(res.data);
  };

  useEffect(()=>{load();},[]);

  const cancel=async(id)=>{
    const reason=prompt("Razlog");
    await cancelAppointment(id,reason);
    load();
  };

  return(
    <div className="container">
      <h2>Moji pregledi</h2>

      {apps.map(a=>(
        <div key={a.id} className="card" style={{marginBottom:15}}>
          <div><b>{new Date(a.dateTime).toLocaleString()}</b></div>
          <div>{a.patient?.name} ({a.patient?.species?.name})</div>

          {a.status==="Scheduled" && (
            <>
              <button className="btn btn-danger" onClick={()=>cancel(a.id)}>Otkaži</button>
              <ReportForm appointmentId={a.id}/>
            </>
          )}

          {a.status==="Cancelled" && <div style={{color:"gray"}}>Otkazano</div>}
          {a.status==="Completed" && <div style={{color:"green"}}>Završeno</div>}
        </div>
      ))}
    </div>
  );
};

export default VetAppointmentsPage;