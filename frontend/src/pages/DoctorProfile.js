import { useEffect, useState } from "react";
import axios from "axios";

export default function DoctorProfile() {
  const [profile, setProfile] = useState({});
  const [specialization, setSpec] = useState("");
  const [experience, setExp] = useState("");
  const [description, setDesc] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://localhost:5000/api/doctor/profile", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      setProfile(res.data);
      setSpec(res.data.specialization || "");
      setExp(res.data.experience || "");
      setDesc(res.data.description || "");
      setStart(res.data.available_start || "");
      setEnd(res.data.available_end || "");
    });
  }, []);

  const save = async () => {
    const token = localStorage.getItem("token");

    await axios.put(
      "http://localhost:5000/api/doctor/profile",
      { specialization, experience, description, available_start: start, available_end: end },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    alert("Profile Updated");
  };

  return (
    <div style={{ textAlign:"center" }}>
      <h1>Doctor Profile</h1>

      <input placeholder="Specialization"
        value={specialization} 
        onChange={e=>setSpec(e.target.value)}
      /><br/><br/>

      <input placeholder="Experience (years)"
        value={experience}
        onChange={e=>setExp(e.target.value)}
      /><br/><br/>

      <textarea placeholder="Description"
        value={description}
        onChange={e=>setDesc(e.target.value)}
      /><br/><br/>

      <label>Available From: </label>
      <input type="time" value={start} onChange={e=>setStart(e.target.value)}/>
      <br/><br/>

      <label>Available To: </label>
      <input type="time" value={end} onChange={e=>setEnd(e.target.value)}/>
      <br/><br/>

      <button onClick={save}>Save</button>
    </div>
  );
}
