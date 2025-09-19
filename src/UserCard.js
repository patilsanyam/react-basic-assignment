import React from "react";

function UserCard({ user }) {
  const avatarUrl = `https://api.dicebear.com/6.x/avataaars/svg?seed=${user.username}&mood=happy`;

  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body d-flex">
        {/* Avatar Section */}
        <div className="me-3 text-center">
          <img
            src={avatarUrl}
            alt={user.username}
            className="rounded"
            style={{ width: "120px", height: "120px", objectFit: "contain" }}
          />
        </div>

        {/* User Details */}
        <div>
          <h5 className="card-title mb-2">{user.name}</h5>
          <p className="card-text mb-1">
            <strong>Email:</strong> {user.email}
          </p>
          <p className="card-text mb-1">
            <strong>Phone:</strong> {user.phone}
          </p>
          <p className="card-text mb-1">
            <strong>Company:</strong> {user.company.name}
          </p>
          <p className="card-text mb-1">
            <strong>Website:</strong> {user.website}
          </p>
          <p className="card-text mb-0">
            <strong>Address:</strong> {user.address.street},{" "}
            {user.address.suite}, {user.address.city}, {user.address.zipcode}
          </p>
        </div>
      </div>
    </div>
  );
}

export default UserCard;
