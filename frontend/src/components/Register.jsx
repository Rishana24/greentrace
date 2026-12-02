
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import { register } from '../store/slices/authSlice';

export default function Register() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error } = useSelector((state) => state.auth);

    const [orgName, setOrgName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('ROLE_ORG_USER');
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const result = await dispatch(
            register({
                orgName,
                email,
                password,
                role
            })
        );

        if (register.fulfilled.match(result)) {
            navigate('/login');
        }
    };
    
    return (
        <div className="register-page">
            <div className="register-box">

                <h1>Create Account</h1>

                <p className="register-subtitle">
                    Register for GreenTrace
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Organization Name</label>

                        <input
                            type="text"
                            value={orgName}
                            onChange={(e) => setOrgName(e.target.value)}
                            placeholder="Enter organization name"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>

                        <div className="password-input-container">

                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>

                        </div>
                    </div>

                    <div className="form-group">
                        <label>Register As</label>

                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="ROLE_ORG_USER">
                                Organization User
                            </option>

                            <option value="ROLE_ENVIRONMENTAL_AUDITOR">
                                Environmental Auditor
                            </option>
                            <option value="ROLE_SYSTEM_GOVERNOR">
                                Admin
                            </option>
                        </select>
                    </div>

                    {error && (
                        <p className="error-text">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Registering...' : 'Register'}
                    </button>

                </form>

                <p className="login-text">
                    Already have an account?{' '}

                    <Link to="/login">
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
}