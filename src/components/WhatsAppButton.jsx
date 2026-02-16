import React from 'react';
import './WhatsAppButton.css';

const WhatsAppButton = () => {
  const phoneNumber = '923001234567'; // Replace with actual WhatsApp number
  const message = 'Hello Capital Cuts! I would like to inquire about your products.';
  
  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <button className="whatsapp-button" onClick={handleClick} aria-label="Chat on WhatsApp">
      <svg
        viewBox="0 0 32 32"
        width="32"
        height="32"
        fill="currentColor"
      >
        <path d="M16 0C7.163 0 0 7.163 0 16c0 2.825.745 5.489 2.051 7.794L.051 31.268l7.695-2.018C10.051 30.643 12.926 31.5 16 31.5c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29c-2.617 0-5.131-.784-7.28-2.254l-.521-.322-5.412 1.42 1.446-5.273-.354-.541C2.448 20.074 1.5 18.081 1.5 16 1.5 7.992 7.992 1.5 16 1.5S30.5 7.992 30.5 16 24.008 30.5 16 30.5z"/>
        <path d="M23.106 19.335c-.368-.184-2.181-1.076-2.517-1.199-.337-.123-.582-.184-.827.184-.245.368-.95 1.199-1.164 1.444-.214.245-.429.276-.797.092-.368-.184-1.553-.573-2.958-1.827-1.093-.975-1.832-2.18-2.046-2.548-.214-.368-.023-.567.161-.75.165-.165.368-.43.552-.645.184-.214.245-.368.368-.613.123-.245.061-.46-.031-.645-.092-.184-.827-1.994-1.133-2.73-.298-.716-.601-.619-.827-.63-.214-.011-.46-.013-.706-.013s-.645.092-.982.46c-.337.368-1.287 1.26-1.287 3.07s1.318 3.561 1.502 3.806c.184.245 2.598 3.967 6.294 5.563.88.38 1.567.607 2.103.777.884.281 1.689.241 2.326.146.71-.106 2.181-.892 2.488-1.753.307-.861.307-1.599.214-1.753-.092-.154-.337-.245-.706-.43z"/>
      </svg>
      <span className="whatsapp-tooltip">Chat with us</span>
    </button>
  );
};

export default WhatsAppButton;
