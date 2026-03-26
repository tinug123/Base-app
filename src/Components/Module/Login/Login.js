import React from "react";

export default function Login() {
  return (
    <>
      <div class="main-wrapper">
        <div class="container-fuild">
          <div class="w-100 overflow-hidden position-relative flex-wrap d-block vh-100">
            <div class="row">
              <div class="col-lg-5">
                <div class="login-background position-relative d-lg-flex align-items-center justify-content-center d-none flex-wrap vh-100">
                  <div class="bg-overlay-img">
                    <img src="assets/img/bg/bg-01.png" class="bg-1" alt="Img" />
                    <img src="assets/img/bg/bg-02.png" class="bg-2" alt="Img" />
                    <img src="assets/img/bg/bg-03.png" class="bg-3" alt="Img" />
                  </div>
                  <div class="authentication-card w-100">
                    <div class="authen-overlay-item border w-100">
                      <div class="my-4 mx-auto authen-overlay-img">
                        <img
                          src="assets/img/bg/authentication-bg-01.png"
                          alt="Img"
                        />
                      </div>
                      <div></div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-lg-7 col-md-12 col-sm-12">
                <div class="row justify-content-center align-items-center vh-100 overflow-auto flex-wrap">
                  <div class="col-md-7 mx-auto vh-100">
                    <form action="SampleIndex" class="vh-100">
                      <div class="vh-100 d-flex flex-column justify-content-between p-4 pb-0">
                        <div class=" mx-auto mb-5 text-center">
                          <img
                            src="assets/img/logo.svg"
                            class="img-fluid"
                            alt="Logo"
                          />
                        </div>
                        <div class="">
                          <div class="text-center mb-3">
                            <h2 class="mb-2">Sign In</h2>
                            <p class="mb-0">
                              Please enter your details to sign in
                            </p>
                          </div>
                          <div class="mb-3">
                            <label class="form-label">User Name</label>
                            <div class="input-group">
                              <input
                                type="text"
                                class="form-control border-end-0"
                              />
                              <span class="input-group-text border-start-0">
                                <i class="ti ti-mail"></i>
                              </span>
                            </div>
                          </div>
                          <div class="mb-3">
                            <label class="form-label">Password</label>
                            <div class="pass-group">
                              <input
                                type="password"
                                class="pass-input form-control"
                              />
                              <span class="ti toggle-password ti-eye-off"></span>
                            </div>
                          </div>
                          <div class="d-flex align-items-center justify-content-between mb-3">
                            <div class="d-flex align-items-center"></div>
                            <div class="text-end">
                              <a
                                href="forgot-password.html"
                                class="link-danger"
                              >
                                Forgot Password?
                              </a>
                            </div>
                          </div>
                          <div class="mb-3">
                            <button type="submit" class="btn btn-primary w-100">
                              Sign In
                            </button>
                          </div>
                        </div>
                        <div class="mt-5 pb-4 text-center">
                          <p class="mb-0 text-gray-9">
                            Copyright &copy; 2024 - Smarthr
                          </p>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
