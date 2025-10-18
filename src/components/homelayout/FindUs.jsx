import React from 'react';
import { FaFacebookF } from 'react-icons/fa';
import { FaInstagram, FaTwitter } from 'react-icons/fa6';

const FindUs = () => {
    return (
        <div>
            <h1 className='font-bold mb-5'>Find Us On</h1>
            <div className="">
                <div className="join join-vertical w-full">
                    <button className="btn bg-base-100 justify-start join-item"><FaFacebookF size={24} /> Facebook</button>
                    <button className="btn bg-base-100 justify-start join-item"><FaTwitter size={24} /> Twitter</button>
                    <button className="btn bg-base-100 justify-start join-item"><FaInstagram size={24} /> Instagram</button>
                </div>
            </div>
        </div>
    );
};

export default FindUs;