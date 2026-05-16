const ProfileCard = ({ name, age, status }) => {
  return (
    <div className="card">
      <h2> User Profile</h2>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Status:</strong> {status}</p>
    </div>
  );
};

export default ProfileCard;