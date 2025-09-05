import React, { useState, useEffect } from 'react';
import { FaPhone, FaCheckCircle, FaLock, FaSync, FaExclamationTriangle } from 'react-icons/fa';
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from './Firebase'; // Import the auth object from your firebase.js file

const OtpFirebase = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [confirmationResult, setConfirmationResult] = useState(null);

  // Initialize RecaptchaVerifier
  useEffect(() => {
    window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
      'size': 'invisible',
      'callback': (response) => {
        // reCAPTCHA solved, allows you to send the OTP
        console.log("reCAPTCHA solved");
      },
      'expired-callback': () => {
        // reCAPTCHA expired, reset it
        setMessage('reCAPTCHA expired. Please try again.');
      }
    });
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsLoading(true);

    // Get the reCAPTCHA verifier instance
    const appVerifier = window.recaptchaVerifier;

    try {
      // Firebase function to send the OTP
      const result = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
      setConfirmationResult(result);
      setIsOtpSent(true);
      setMessage('OTP has been sent to your phone number.');
    } catch (error) {
      console.error("Error sending OTP: ", error);
      setMessage(`Failed to send OTP. Error: ${error.message}`);
      // Re-render the reCAPTCHA widget if the request fails
      window.recaptchaVerifier.render().then(function(widgetId) {
        window.grecaptcha.reset(widgetId);
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsLoading(true);

    try {
      // Firebase function to verify the OTP
      await confirmationResult.confirm(otp);
      setIsOtpVerified(true);
      setMessage('Phone number verified successfully!');
    } catch (error) {
      console.error("Error verifying OTP: ", error);
      setMessage(`Invalid OTP. Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setPhoneNumber('');
    setOtp('');
    setIsOtpSent(false);
    setIsOtpVerified(false);
    setMessage('');
    setConfirmationResult(null);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg border border-gray-200">
        <div className="flex flex-col items-center">
          {isOtpVerified ? (
            <FaCheckCircle className="text-green-500 text-5xl mb-4" />
          ) : (
            <FaPhone className="text-blue-500 text-5xl mb-4" />
          )}
          <h2 className="text-2xl font-bold text-gray-900 text-center">
            {isOtpVerified ? 'Verification Successful' : isOtpSent ? 'Verify OTP' : 'Register Phone Number'}
          </h2>
          <p className="mt-2 text-sm text-center text-gray-600">
            {isOtpVerified ? 'Your phone number has been successfully verified.' : isOtpSent ? 'Please enter the OTP sent to your phone number.' : 'Enter your phone number to receive an OTP.'}
          </p>
        </div>

        {message && (
          <div className={`p-3 rounded-md text-sm text-center ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            <div className="flex items-center justify-center">
                {message.includes('success') ? <FaCheckCircle className="mr-2" /> : <FaExclamationTriangle className="mr-2" />}
                {message}
            </div>
          </div>
        )}

        {!isOtpVerified ? (
          <form onSubmit={isOtpSent ? handleVerifyOtp : handleRegister} className="space-y-4">
            {!isOtpSent && (
              <div className="relative">
                <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  autoComplete="tel"
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., +1234567890"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                />
              </div>
            )}

            {isOtpSent && (
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="otp"
                  name="otp"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  autoComplete="one-time-code"
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
              </div>
            )}

            <button
              type="submit"
              className={`w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white transition-colors duration-300 ${
                isLoading
                  ? 'bg-blue-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
              }`}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <FaSync className="animate-spin mr-2" />
                  {isOtpSent ? 'Verifying...' : 'Sending OTP...'}
                </>
              ) : (
                isOtpSent ? 'Verify OTP' : 'Send OTP'
              )}
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <button
              onClick={handleReset}
              className="w-full flex justify-center items-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <FaSync className="mr-2" />
              Start Over
            </button>
          </div>
        )}
      </div>
      {/* Container for Firebase reCAPTCHA */}
      <div id="recaptcha-container"></div>
    </div>
  );
};

export default OtpFirebase;