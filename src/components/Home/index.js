import {FaCamera} from 'react-icons/fa'
import './index.css'

function Profile() {
    return(
        <div className="app-container">
            <div className="profile-card">
                <div className="header">
                    <h1 className="heading">Account Settings</h1>
                </div>

                <div className="profile-section">
                    <div className="user-info">
                        <div className="image-container">
                            <img
                            src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Elon_Musk_-_54820081119_%28cropped%29.jpg/500px-Elon_Musk_-_54820081119_%28cropped%29.jpg"
                            alt="profile"
                            className="profile-image"
                            />
                            <div className="camera-icon-container">
                                <FaCamera className="camera-icon" />
                            </div>
                        </div>

                        <div className="details">
                            <h1 className="name">Marry Doe</h1>
                            <p className="email">Marry@gmail.com</p>
                        </div>
                    </div>
                    <p className="description">
                            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
                            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
                            Erat, Sed Diam
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Profile