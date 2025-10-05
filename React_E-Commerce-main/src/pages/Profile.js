import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar, Footer } from "../components/Index";

const predefinedAvatars = [
  "https://png.pngtree.com/png-vector/20231129/ourlarge/pngtree-business-girl-avatar-cartoon-png-image_10776638.png",
  "https://th.bing.com/th/id/OIP.4z29dyFeoobHsqeQTPYspAAAAA?w=201&h=202&c=7&r=0&o=5&dpr=1.5&pid=1.7",
  "https://png.pngtree.com/png-vector/20231014/ourmid/pngtree-man-avatar-clipart-illustration-png-image_10160103.png",
  "https://img.freepik.com/premium-vector/school-teacher-education-children-class-knowledge-illustration-student-vector-teaching-des_1013341-462748.jpg?w=2000",
];


const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(predefinedAvatars[0]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    username: "",
    phone: "",
    address: "",
    bio: "",
    avatar: predefinedAvatars[0],
  });

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setFormData(parsedUser);
      setAvatarPreview(parsedUser.avatar || predefinedAvatars[0]);
    } else {
      const guest = {
        name: "Guest User",
        email: "Not Provided",
        username: "guest",
        phone: "",
        address: "",
        bio: "",
        guest: true,
        avatar: predefinedAvatars[0],
      };
      setUser(guest);
      setFormData(guest);
      setAvatarPreview(guest.avatar);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePredefinedAvatar = (url) => {
    setAvatarPreview(url);
    setFormData((prev) => ({ ...prev, avatar: url }));
  };

  const handleSave = () => {
    const saveData = { ...formData, avatar: avatarPreview };
    setUser(saveData);
    sessionStorage.setItem("user", JSON.stringify(saveData));
    setIsEditing(false);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    navigate("/login");
  };

  const handleHome = () => navigate("/home");

  if (!user) return null;

  return (
    <>
      <style>{`
        .profile-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 3rem 1rem;
          background: linear-gradient(135deg, #f9f0ff, #fff);
          animation: fadeIn 1s ease-in-out;
        }
        .profile-card {
          background: #fff;
          border-radius: 20px;
          padding: 2rem;
          max-width: 500px;
          width: 100%;
          text-align: center;
          box-shadow: 0 8px 20px rgba(0,0,0,0.1);
          animation: slideUp 1s ease forwards;
        }
        .avatar-preview {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          border: 3px solid #6f42c1;
          margin-bottom: 1rem;
          cursor: pointer;
          transition: transform 0.3s ease;
        }
        .avatar-preview:hover { transform: scale(1.05); }
        .avatar-selection {
          display: flex;
          gap: 10px;
          justify-content: center;
          margin-bottom: 1rem;
        }
        .avatar-selection img {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          cursor: pointer;
          border: 2px solid #ccc;
          transition: all 0.3s ease;
        }
        .avatar-selection img.selected { border: 3px solid #6f42c1; }
        .form-group { text-align: left; margin-bottom: 10px; }
        .form-group label { font-weight: 600; color: #6f42c1; }
        .form-group input, .form-group textarea {
          width: 100%;
          padding: 8px;
          border-radius: 6px;
          margin-top: 4px;
          border: 1px solid #ccc;
        }
        .btn {
          padding: 8px 16px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          margin: 5px;
          transition: all 0.3s ease;
        }
        .btn-edit { background: #6f42c1; color: #fff; }
        .btn-edit:hover { background: #8c5bff; }
        .btn-cancel { background: #ccc; color: #000; }
        .btn-cancel:hover { background: #aaa; }
        .btn-logout { background: #ff4d4d; color: #fff; }
        .btn-logout:hover { background: #ff1a1a; }
        .btn-home { background: #34a853; color: #fff; }
        .btn-home:hover { background: #2a8c45; }

        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes slideUp { from { opacity:0; transform: translateY(40px);} to {opacity:1; transform: translateY(0);} }
      `}</style>

      <Navbar />
      <div className="profile-container">
        <div className="profile-card">
          <h2>Profile</h2>
          <img src={avatarPreview} alt="Avatar" className="avatar-preview" />

          {isEditing && (
            <div className="avatar-selection">
              {predefinedAvatars.map((url, i) => (
                <img
                  key={i}
                  src={url}
                  alt={`Avatar ${i+1}`}
                  className={avatarPreview === url ? "selected" : ""}
                  onClick={() => handlePredefinedAvatar(url)}
                />
              ))}
            </div>
          )}

          {["name","username","email","phone","address","bio"].map((field) => (
            <div className="form-group" key={field}>
              <label>{field.charAt(0).toUpperCase()+field.slice(1)}:</label>
              {isEditing ? (
                field==="bio" ? (
                  <textarea name={field} value={formData[field]||""} onChange={handleChange}/>
                ) : (
                  <input name={field} value={formData[field]||""} onChange={handleChange}/>
                )
              ) : <p>{formData[field]}</p>}
            </div>
          ))}

          <div>
            {isEditing ? (
              <>
                <button className="btn btn-edit" onClick={handleSave}>Save</button>
                <button className="btn btn-cancel" onClick={() => setIsEditing(false)}>Cancel</button>
              </>
            ) : (
              <>
                <button className="btn btn-edit" onClick={() => setIsEditing(true)}>Edit Profile</button>
                {!user.guest && <button className="btn btn-logout" onClick={handleLogout}>Logout</button>}
                <button className="btn btn-home" onClick={handleHome}>Home</button>
              </>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Profile;
