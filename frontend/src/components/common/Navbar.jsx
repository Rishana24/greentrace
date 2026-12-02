
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/slices/authSlice';

export default function Navbar() {
    const user = useSelector((state) => state.auth?.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    if (!user) {
        return null;
    }

    const canViewFactors =
        user?.role === 'ROLE_SYSTEM_GOVERNOR' ||
        user?.role === 'ROLE_ENVIRONMENTAL_AUDITOR' ||
        user?.role === 'ROLE_ORG_USER';

    const isActive = (path) => {
        if (path === '/') {
            return location.pathname === '/';
        }
        return location.pathname.startsWith(path);
    };

    return (
        <nav className="navbar">

            <Link to="/" className="navbar-brand">
                GreenTrace
            </Link>

            <div className="navbar-links">

                <Link to="/" className={isActive('/') ? 'active' : ''}>
                    Dashboard
                </Link>

                <Link to="/activities" className={isActive('/activities') ? 'active' : ''}>
                    Activities
                </Link>

                <Link to="/reports" className={isActive('/reports') ? 'active' : ''}>
                    Reports
                </Link>

                {canViewFactors && (
                    <Link to="/factors" className={isActive('/factors') ? 'active' : ''}>
                        Factors
                    </Link>
                )}

            </div>

            <div className="navbar-auth">

                <span>
                    Welcome back! {user.email}
                </span>

                <button
                    type="button"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </nav>
    );
}