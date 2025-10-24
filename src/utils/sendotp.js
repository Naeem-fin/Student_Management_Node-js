const crypto = require('crypto');
function sendOTP (phone) {
    const otp =crypto.randomInt(100000, 999999).toString();
    console.log(`Sending OTP ${otp} to phone number ${phone}`);
    return otp;
}

function verifyOTP(inputOtp, actualOtp) {
    return inputOtp === actualOtp;
}

function OTPExpiryTime( time = 5) {
    // OTP expiry time in minutes
    return new Date(Date.now() + time * 60000); // 5 minutes from now
}

module.exports = {
    sendOTP,
    verifyOTP,
    OTPExpiryTime
};