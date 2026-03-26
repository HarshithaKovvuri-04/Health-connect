import { useState } from "react";
import axios from "axios";

export default function AddRemedy() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const submit = async () => {
    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/remedies",
      { title, description: desc },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    alert("Remedy Added +10 Credits");
    window.location.reload();
  };

  return (
    <div style={{ textAlign:"center" }}>
      <h1>Add Remedy</h1>

      <input placeholder="Remedy Title"
        onChange={(e)=>setTitle(e.target.value)} />

      <br/><br/>

      <textarea placeholder="Description"
        onChange={(e)=>setDesc(e.target.value)} />

      <br/><br/>

      <button onClick={submit}>Submit Remedy</button>
    </div>
  );
}
