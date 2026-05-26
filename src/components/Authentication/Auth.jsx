import React from 'react'
import { useContext } from "react";
import { GAuthContext } from "../../authContext/GAuthContext";

const GAuthButtons = () => {
    const { signIn } = useContext(GAuthContext);

    return (
        <div className="auth-container">
            <button onClick={signIn} className="signin-btn">
                Sign In with Google
            </button>
        </div >
    );
};

export default GAuthButtons