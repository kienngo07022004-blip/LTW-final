import React, { useState, useEffect } from "react";
import { Typography, Button } from "@mui/material";

import "./styles.css";
import { useParams, Link } from "react-router-dom";
import models from "../../modelData/models";
/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
  const [details, setDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { userId } = useParams();
  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const response = await fetch(
          `https://twk42d-8081.csb.app/api/user/${userId}`
        );
        if (!response.ok)
          throw new Error(`HTTP error! Status: ${response.status}`);

        const data = await response.json();
        setDetails(data);
      } catch (err) {
        console.error("Lỗi khi fetch chi tiết:", err);
        setError("Không thể tải chi tiết người dùng.");
      } finally {
        setLoading(false);
      }
    };
    if (userId) {
      fetchDetail();
    }
  }, [userId]);
  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  return (
    <>
      <Typography variant="h4" gutterBottom>
        {details.last_name}
      </Typography>
      <Typography variant="h6" color="textSecondary">
        {details.occupation}
      </Typography>
      <Typography variant="body1" style={{ marginTop: "10px" }}>
        <strong>Location:</strong> {details.location}
      </Typography>
      <Typography variant="body1" style={{ margin: "10px 0px 20px 0px" }}>
        <strong>Description:</strong>
        <br />
        <span dangerouslySetInnerHTML={{ __html: details.description }} />
      </Typography>
      <Link to={`/photos/${details._id}`} style={{ textDecoration: "none" }}>
        <Button variant="contained" color="primary">
          View Photos
        </Button>
      </Link>
    </>
  );
}

export default UserDetail;
