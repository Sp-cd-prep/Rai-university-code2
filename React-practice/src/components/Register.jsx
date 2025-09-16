import React, { useState } from "react";
import axios from 'axios';
import { useNavigate } from "react-router-dom";
const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      const { data } = await axios.post("http://localhost:3070/register", {
        email,
        password,
      });
      console.log(data,"data");
      if(data.token){
          localStorage.setItem("token",data.token); 
            navigate("/dashboard");
      }
      else{
        alert(data.msg);
        navigate('/login');
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={email}
        placeholder="Enter mailid"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="text"
        value={password}
        placeholder="enter password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleRegister}>Sign-Up</button>
    </div>
  );
};

export default Register;
