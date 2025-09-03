import 'leaflet/dist/leaflet.css';
import '../App.css';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faExclamationTriangle, faHardHat, faBell, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';

const NavBar = () => {
  return (
    <nav  className="shadow-lg text-white p-4 flex items-center justify-between sticky top-0 z-50"style={{ backgroundColor: '#ee001e' }}>
      <div className="flex items-center space-x-4">
        <div className="text-xl font-bold font-inter">Connexes</div>
      </div>
      <div className="flex items-center space-x-6">
        <Link to="/" className="flex items-center text-base font-medium transition-transform duration-300 transform hover:scale-110">
  <FontAwesomeIcon icon={faHome} className="mr-2" /> Home
</Link>
<Link to="/incidents" className="flex items-center text-base font-medium transition-transform duration-300 transform hover:scale-110">
  <FontAwesomeIcon icon={faExclamationTriangle} className="mr-2" /> Incidents
</Link>
<Link to="/engineers" className="flex items-center text-base font-medium transition-transform duration-300 transform hover:scale-110">
  <FontAwesomeIcon icon={faHardHat} className="mr-2" /> Engineers
</Link>

        <button className="flex items-center text-sm font-medium transition-transform duration-300 transform hover:scale-110">
          <FontAwesomeIcon icon={faBell} className="text-lg" />
        </button>
       <button
  onClick={() => {
    localStorage.removeItem("admin"); // or clear all: localStorage.clear();
    window.location.href = "http://127.0.0.1:5500/login/engineer%20verizon/login.html"; // Adjust this URL if your login page is hosted elsewhere
  }}
  className="flex items-center text-sm font-medium transition-transform duration-300 transform hover:scale-110"
>
  <FontAwesomeIcon icon={faSignOutAlt} className="mr-2" /> Logout
</button>
      </div>
    </nav>
  );
};
export default NavBar;
