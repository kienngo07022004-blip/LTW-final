import React, { useState, useEffect } from "react";
import {
  Typography,
  Divider,
  List,
  ListItem,
  Card,
  CardHeader,
  CardMedia,
  CardContent,
  ListItemText,
  Box,
  TextField,
  Button,
} from "@mui/material";

import "./styles.css";
import { useParams, Link } from "react-router-dom";
import models from "../../modelData/models";
import { getUserInfo } from "../../utils/AuthContext";
/**
 * Define UserPhotos, a React component of Project 4.
 */
function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cmtInput, setCmtInput] = useState({});
  const fetchPhotos = async () => {
    try {
      const response = await fetch(
        `https://twk42d-8081.csb.app/api/photo/photosOfUser/${userId}`
      );

      if (!response.ok)
        throw new Error(`HTTP error! Status: ${response.status}`);
      const data = await response.json();
      setPhotos(data);
    } catch (err) {
      console.error("Lỗi khi tải ảnh:", err);
      setError("Không thể tải ảnh của người dùng này.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (userId) {
      fetchPhotos();
    }
  }, [userId]);
  const handleCmtChange = (photoId, e) => {
    setCmtInput((prev) => ({
      ...prev,
      [photoId]: e,
    }));
  };
  const handleCmtSubmit = async (photoId) => {
    const commentText = cmtInput[photoId];

    if (!commentText || commentText.trim() === "") return;
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `https://twk42d-8081.csb.app/api/photo/commentsOfPhoto/${photoId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify({ comment: commentText }),
        }
      );
      if (!response.ok) {
        throw new Error("Gửi comment thất bại");
      }
      setCmtInput((prev) => ({ ...prev, [photoId]: "" }));
      fetchPhotos();
    } catch (err) {
      console.error("Lỗi gửi comment:", err);
      alert("Lỗi khi gửi bình luận. Vui lòng thử lại.");
    }
  };
  if (loading)
    return (
      <Typography variant="body1" style={{ margin: "20px" }}>
        Loading photos...
      </Typography>
    );
  if (error)
    return (
      <Typography variant="body1" color="error" style={{ margin: "20px" }}>
        {error}
      </Typography>
    );
  if (!photos || photos.length === 0) {
    return (
      <Typography variant="body1" style={{ margin: "20px" }}>
        This user has not posted any photos.
      </Typography>
    );
  }
  return (
    <div style={{ margin: "20px" }}>
      <Typography variant="h4" gutterBottom>
        User Photos
      </Typography>
      {photos.map((photo) => (
        <Card
          key={photo._id}
          variant="outlined"
          style={{ marginBottom: "40px" }}
        >
          <CardHeader
            title={`Posted on: ${photo.date_time}`}
            style={{ backgroundColor: "#f5f5f5" }}
          />
          <CardMedia
            component="img"
            image={`/images/${photo.file_name}`}
            alt={photo.file_name}
            style={{
              objectFit: "contain",
              maxHeight: "500px",
              backgroundColor: "#000",
            }}
          />

          <CardContent>
            {photo.comments && photo.comments.length > 0 ? (
              <List>
                <Typography variant="h6">Comments:</Typography>
                {photo.comments.map((comment) => (
                  <>
                    <ListItem alignItems="flex-start">
                      <ListItemText
                        primary={
                          <Typography variant="body1">
                            <Link
                              to={`/users/${comment.user._id}`}
                              style={{
                                textDecoration: "none",
                                fontWeight: "bold",
                                color: "#1976d2",
                              }}
                            >
                              {comment.user.first_name} {comment.user.last_name}
                            </Link>
                            <span
                              style={{
                                fontSize: "0.8em",
                                color: "gray",
                                marginLeft: "10px",
                              }}
                            >
                              {comment.date_time}
                            </span>
                          </Typography>
                        }
                        secondary={
                          <Typography
                            component="span"
                            variant="body2"
                            color="text.primary"
                            style={{ marginTop: "5px", display: "block" }}
                          >
                            {comment.comment}
                          </Typography>
                        }
                      />
                    </ListItem>
                    <Divider />
                  </>
                ))}
              </List>
            ) : (
              <Typography variant="body2" color="textSecondary">
                No comments yet.
              </Typography>
            )}
            <Divider />
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
              <TextField
                label="Viết bình luận..."
                multiline
                fullWidth
                variant="outlined"
                size="small"
                value={cmtInput[photo._id] || ""}
                onChange={(e) => handleCmtChange(photo._id, e.target.value)}
              />
              <Button
                variant="contained"
                color="primary"
                disabled={!cmtInput[photo._id]}
                onClick={() => handleCmtSubmit(photo._id)}
                sx={{ height: "40px" }}
              >
                Gửi
              </Button>
            </Box>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default UserPhotos;
