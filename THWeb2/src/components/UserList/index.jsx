import React, { useState, useEffect } from "react";
import { Divider, List, ListItem, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";
import "./styles.css";
import models from "../../modelData/models";

/**
 * Define UserList, a React component of Project 4.
 */
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://twk42d-8081.csb.app/api/user/list"
        );
        if (!response.ok)
          throw new Error(`HTTP error! Status: ${response.status}`);
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        console.error("Lỗi khi fetch users:", err);
        setError("Không thể tải danh sách người dùng.");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);
  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  return (
    <div>
      <List component="nav">
        {users.map((item) => (
          <>
            <Link
              to={`/users/${item._id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <ListItem>
                <ListItemText primary={`${item.first_name ? item.first_name : ""} ${item.last_name ? item.last_name : ""}`} />
              </ListItem>
            </Link>
            <Divider />
          </>
        ))}
      </List>
    </div>
  );
}

export default UserList;
