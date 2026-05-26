import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { GAuthContext } from '../authContext/GAuthContext';

const Navigation = () => {
    const [currentActive, setCurrentActive] = useState('0');
    const { signOut, isAuthorized } = useContext(GAuthContext); // ✅ use correct context

    return (
        <div className="main-navigation-container">
            <div className={`navigation-btn-container ${currentActive === '0' ? 'active' : ''}`}>
                <Link to='/' className='main-link' onClick={() => setCurrentActive('0')}>Home</Link>
            </div>
            <div className={`navigation-btn-container ${currentActive === '1' ? 'active' : ''}`}>
                <Link to='/upload' className='main-link' onClick={() => setCurrentActive('1')}>Upload</Link>
            </div>
            <div className={`navigation-btn-container ${currentActive === '2' ? 'active' : ''}`}>
                <Link to='/docx-manager' className='main-link' onClick={() => setCurrentActive('2')}>My Drive</Link>
            </div>
            {
                isAuthorized ?
                    (
                        <button onClick={() => signOut()} className='sign-out-btn'>Log Out</button>
                    ) 
                    :
                    ""
            }
        </div>
    );
};

export default Navigation;
