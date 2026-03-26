import React from "react";
import AxiosServices from "./AxiosService";

const Auth = new AxiosServices();

class AuthenticationService {
  getData = async (authentication) => {
    return Auth.post("/Login/Authenticate", authentication);
  };

  forgotpassword = async (user) => {
    return Auth.post("/Login/ForgetPassword", user);
  };

  verifyotp = async (otp) => {
    return Auth.get(
      `/Login/ForgotpasswordCheckOtp?Username=${otp.Username}&otp=${otp.otp}`
    );
  };

  resetpassword = async (resetdata) => {
    return Auth.post("/Login/ChangePasswordFromOTP", resetdata);
  };
  ChangePassword = async (changepass) => {
    return Auth.post("/Login/ChangePassword", changepass);
  };
}

export default AuthenticationService;
