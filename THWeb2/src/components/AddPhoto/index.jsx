import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { getUserInfo } from "../../utils/AuthContext";

function AddPhoto() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const user = getUserInfo();
  const navigate = useNavigate();

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        setMessage("Vui lòng chọn file ảnh hợp lệ");
        setSelectedFile(null);
        setPreview(null);
        return;
      }

      setPreview(URL.createObjectURL(file));
      setSelectedFile(file);
      setMessage("");
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage("Vui lòng chọn một ảnh để tải lên.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("Bạn chưa đăng nhập.");
      navigate("/login");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("photo", selectedFile);

    try {
      const response = await axios.post(
        "https://twk42d-8081.csb.app/api/photo/photos/new",
        formData,
        {
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.status === 201) {
        setMessage("Tải ảnh thành công!");
        setSelectedFile(null);
        setPreview(null);
        navigate(`/photos/${user.userId}`);
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Có lỗi xảy ra khi tải ảnh. Vui lòng thử lại."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-photo-container">
      <h2>Thêm ảnh mới</h2>

      <div className="upload-section">
        <input
          type="file"
          onChange={handleFileChange}
          accept="image/*"
          id="photo-upload"
          className="file-input"
        />
        <label htmlFor="photo-upload" className="upload-label">
          Chọn ảnh
        </label>

        {preview && (
          <div className="image-preview">
            <img src={preview} alt="Preview" />
          </div>
        )}

        <button
          onClick={handleUpload}
          disabled={!selectedFile || loading}
          className="upload-button"
        >
          {loading ? "Đang tải lên..." : "Tải lên"}
        </button>
      </div>

      {message && (
        <div
          className={`message ${
            message.includes("thành công") ? "success" : "error"
          }`}
        >
          {message}
        </div>
      )}
    </div>
  );
}

export default AddPhoto;
