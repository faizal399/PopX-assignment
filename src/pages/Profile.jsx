const Profile = () => {
  return (
    <div className="profile-page">
  
      <div className="profile-header">
        <h3>Account Settings</h3>
      </div>

      <div className="profile-content">
        <div className="profile-top">
          <div className="avatar-wrapper">
            <img src="public/Ellipse 114.png" alt="profile" />
            <div className="camera-icon">
              <img src="Group 1585.svg" alt="" />
            </div>
          </div>

          <div>
            <h4>Marry Doe</h4>
            <p>Marry@gmail.com</p>
          </div>
        </div>

       
        <p className="profile-desc">
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
          nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,
          sed diam.
        </p>

        <div className="divider"></div>
      </div>
    </div>
  );
};

export default Profile;
