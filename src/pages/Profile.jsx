import { getStorageData } from "../utils/localStorage";

function Profile() {
  const currentUser = getStorageData("currentUser", null);

  return (
    <main className="simple-page">
      <section className="profile-section">
        <p className="page-eyebrow">MY PROFILE</p>
        <h1>Profile details</h1>

        <div className="profile-details">
          <p>
            <span>Name:</span> {currentUser?.name || "Not available"}
          </p>

          <p>
            <span>Email:</span> {currentUser?.email || "Not available"}
          </p>

          <p>
            <span>Role:</span>{" "}
            {currentUser?.role === "teacher" ? "Teacher" : "Student"}
          </p>
        </div>
      </section>
    </main>
  );
}

export default Profile;