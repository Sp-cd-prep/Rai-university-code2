import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Dashboard = () => {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("You must be loggedin to access Dashbaord");
      navigate('/login')
    } else {
      axios
        .get("http://localhost:3070/dashboard", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => {
          setMessage(res.data.msg);
        })
        .catch(() => {
          alert("Invalid Token");
          navigate("'login");
        });
    }
  }, [navigate]);

  return (
    <>
      <div>Welcome to dashboard</div>;<p>{message}</p>
    </>
  );
};

export default Dashboard;
