import React from "react";

export default function Create() {
  return (
    <>
      <div class="row">
        <div class="col-md-12">
          <div class="d-flex align-items-center flex-wrap row-gap-3 bg-light w-100 rounded p-3 mb-4">
            <div class="d-flex align-items-center justify-content-center avatar avatar-xxl rounded-circle border border-dashed me-2 flex-shrink-0 text-dark frames">
              <i class="ti ti-photo text-gray-2 fs-16"></i>
            </div>
            <div class="profile-upload">
              <div class="mb-2">
                <h6 class="mb-1">Upload Profile Image</h6>
                <p class="fs-12">Image should be below 4 mb</p>
              </div>
              <div class="profile-uploader d-flex align-items-center">
                <div class="drag-upload-btn btn btn-sm btn-primary me-2">
                  Upload
                  <input
                    type="file"
                    class="form-control image-sign"
                    multiple=""
                  />
                </div>
                <a href="javascript:void(0);" class="btn btn-light btn-sm">
                  Cancel
                </a>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="mb-3">
            <label class="form-label">
              First Name <span class="text-danger"> *</span>
            </label>
            <input type="text" class="form-control" />
          </div>
        </div>
        <div class="col-md-4">
          <div class="mb-3">
            <label class="form-label">Last Name</label>
            <input type="email" class="form-control" />
          </div>
        </div>
        <div class="col-md-4">
          <div class="mb-3">
            <label class="form-label">
              Job Title <span class="text-danger"> *</span>
            </label>
            <input type="text" class="form-control" />
          </div>
        </div>
        <div class="col-md-4">
          <div class="mb-3">
            <label class="form-label">
              Company Name <span class="text-danger"> *</span>
            </label>
            <select
              class="select select2-hidden-accessible"
              data-select2-id="select2-data-1-yp0w"
              tabindex="-1"
              aria-hidden="true"
            >
              <option data-select2-id="select2-data-3-kiwm">Select</option>
              <option>BrightWave Innovations</option>
              <option>Stellar Dynamics</option>
              <option>Quantum Nexus</option>
            </select>
            <span
              class="select2 select2-container select2-container--default"
              dir="ltr"
              data-select2-id="select2-data-2-eywm"
              style={{ width: "100%" }}
            >
              <span class="selection">
                <span
                  class="select2-selection select2-selection--single"
                  role="combobox"
                  aria-haspopup="true"
                  aria-expanded="false"
                  tabindex="0"
                  aria-disabled="false"
                  aria-labelledby="select2-8964-container"
                  aria-controls="select2-8964-container"
                >
                  <span
                    class="select2-selection__rendered"
                    id="select2-8964-container"
                    role="textbox"
                    aria-readonly="true"
                    title="Select"
                  >
                    Select
                  </span>
                  <span class="select2-selection__arrow" role="presentation">
                    <b role="presentation"></b>
                  </span>
                </span>
              </span>
              <span class="dropdown-wrapper" aria-hidden="true"></span>
            </span>
          </div>
        </div>
        <div class="col-md-4">
          <div class="mb-3">
            <label class="form-label">Email</label>
            <input type="text" class="form-control" />
          </div>
        </div>
        <div class="col-md-4">
          <div class="mb-3">
            <label class="form-label">
              Phone Number <span class="text-danger"> *</span>
            </label>
            <input type="text" class="form-control" />
          </div>
        </div>
        <div class="col-md-4">
          <div class="mb-3">
            <label class="form-label">
              Phone Number 2<span class="text-danger"> *</span>
            </label>
            <input type="text" class="form-control" />
          </div>
        </div>
        <div class="col-md-4">
          <div class="mb-3">
            <label class="form-label">Fax</label>
            <input type="text" class="form-control" />
          </div>
        </div>
        <div class="col-md-4">
          <div class="input-block mb-3">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <label class="col-form-label p-0">
                Deals <span class="text-danger"> *</span>
              </label>
              <a
                href="#"
                class="add-new text-primary"
                data-bs-target="#add_deals"
                data-bs-toggle="modal"
              >
                <i class="ti ti-plus text-primary me-1"></i>Add New
              </a>
            </div>
            <select
              class="select select2-hidden-accessible"
              data-select2-id="select2-data-4-t3ut"
              tabindex="-1"
              aria-hidden="true"
            >
              <option data-select2-id="select2-data-6-k3no">Select</option>
              <option>Collins</option>
              <option>Konopelski</option>
              <option>Adams</option>
            </select>
            <span
              class="select2 select2-container select2-container--default"
              dir="ltr"
              data-select2-id="select2-data-5-guue"
              style={{ width: "100%" }}
            >
              <span class="selection">
                <span
                  class="select2-selection select2-selection--single"
                  role="combobox"
                  aria-haspopup="true"
                  aria-expanded="false"
                  tabindex="0"
                  aria-disabled="false"
                  aria-labelledby="select2-dfrb-container"
                  aria-controls="select2-dfrb-container"
                >
                  <span
                    class="select2-selection__rendered"
                    id="select2-dfrb-container"
                    role="textbox"
                    aria-readonly="true"
                    title="Select"
                  >
                    Select
                  </span>
                  <span class="select2-selection__arrow" role="presentation">
                    <b role="presentation"></b>
                  </span>
                </span>
              </span>
              <span class="dropdown-wrapper" aria-hidden="true"></span>
            </span>
          </div>
        </div>
        <div class="col-md-4">
          <div class="mb-3">
            <label class="form-label">
              Date of Birth <span class="text-danger"> *</span>{" "}
            </label>
            <div class="input-icon-end position-relative">
              <input
                type="text"
                class="form-control datetimepicker"
                placeholder="dd/mm/yyyy"
              />
              <span class="input-icon-addon">
                <i class="ti ti-calendar text-gray-7"></i>
              </span>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="mb-3 ">
            <label class="form-label">
              Ratings <span class="text-danger"> *</span>
            </label>
            <div class="input-icon-end position-relative">
              <input type="text" class="form-control" />
              <span class="input-icon-addon">
                <i class="ti ti-star text-gray-6"></i>
              </span>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="mb-3 ">
            <label class="form-label">
              Owner <span class="text-danger"> *</span>
            </label>
            <select
              class="select select2-hidden-accessible"
              data-select2-id="select2-data-7-qiur"
              tabindex="-1"
              aria-hidden="true"
            >
              <option data-select2-id="select2-data-9-0zj1">Select</option>
              <option>Hendry Milner</option>
              <option>Guilory Berggren</option>
              <option>Jami Carlile</option>
            </select>
            <span
              class="select2 select2-container select2-container--default"
              dir="ltr"
              data-select2-id="select2-data-8-fu31"
              style={{ width: "100%" }}
            >
              <span class="selection">
                <span
                  class="select2-selection select2-selection--single"
                  role="combobox"
                  aria-haspopup="true"
                  aria-expanded="false"
                  tabindex="0"
                  aria-disabled="false"
                  aria-labelledby="select2-8zg1-container"
                  aria-controls="select2-8zg1-container"
                >
                  <span
                    class="select2-selection__rendered"
                    id="select2-8zg1-container"
                    role="textbox"
                    aria-readonly="true"
                    title="Select"
                  >
                    Select
                  </span>
                  <span class="select2-selection__arrow" role="presentation">
                    <b role="presentation"></b>
                  </span>
                </span>
              </span>
              <span class="dropdown-wrapper" aria-hidden="true"></span>
            </span>
          </div>
        </div>
        <div class="col-md-4">
          <div class="mb-3 ">
            <label class="form-label">
              Industry <span class="text-danger"> *</span>
            </label>
            <select
              class="select select2-hidden-accessible"
              data-select2-id="select2-data-10-hoor"
              tabindex="-1"
              aria-hidden="true"
            >
              <option data-select2-id="select2-data-12-gyd3">Select</option>
              <option>Retail Industry</option>
              <option>Banking</option>
              <option>Hotels</option>
              <option>Financial Services</option>
              <option>Insurance</option>
            </select>
            <span
              class="select2 select2-container select2-container--default"
              dir="ltr"
              data-select2-id="select2-data-11-9ray"
              style={{ width: "100%" }}
            >
              <span class="selection">
                <span
                  class="select2-selection select2-selection--single"
                  role="combobox"
                  aria-haspopup="true"
                  aria-expanded="false"
                  tabindex="0"
                  aria-disabled="false"
                  aria-labelledby="select2-wypt-container"
                  aria-controls="select2-wypt-container"
                >
                  <span
                    class="select2-selection__rendered"
                    id="select2-wypt-container"
                    role="textbox"
                    aria-readonly="true"
                    title="Select"
                  >
                    Select
                  </span>
                  <span class="select2-selection__arrow" role="presentation">
                    <b role="presentation"></b>
                  </span>
                </span>
              </span>
              <span class="dropdown-wrapper" aria-hidden="true"></span>
            </span>
          </div>
        </div>
        <div class="col-md-4">
          <div class="mb-3 ">
            <label class="form-label">
              Currency <span class="text-danger"> *</span>
            </label>
            <select
              class="select select2-hidden-accessible"
              data-select2-id="select2-data-13-32bc"
              tabindex="-1"
              aria-hidden="true"
            >
              <option data-select2-id="select2-data-15-6ozz">Select</option>
              <option>USD</option>
              <option>Euro</option>
            </select>
            <span
              class="select2 select2-container select2-container--default"
              dir="ltr"
              data-select2-id="select2-data-14-uoyt"
              style={{ width: "100%" }}
            >
              <span class="selection">
                <span
                  class="select2-selection select2-selection--single"
                  role="combobox"
                  aria-haspopup="true"
                  aria-expanded="false"
                  tabindex="0"
                  aria-disabled="false"
                  aria-labelledby="select2-phpr-container"
                  aria-controls="select2-phpr-container"
                >
                  <span
                    class="select2-selection__rendered"
                    id="select2-phpr-container"
                    role="textbox"
                    aria-readonly="true"
                    title="Select"
                  >
                    Select
                  </span>
                  <span class="select2-selection__arrow" role="presentation">
                    <b role="presentation"></b>
                  </span>
                </span>
              </span>
              <span class="dropdown-wrapper" aria-hidden="true"></span>
            </span>
          </div>
        </div>
        <div class="col-md-4">
          <div class="mb-3 ">
            <label class="form-label">
              Language <span class="text-danger"> *</span>
            </label>
            <select
              class="select select2-hidden-accessible"
              data-select2-id="select2-data-16-45x8"
              tabindex="-1"
              aria-hidden="true"
            >
              <option data-select2-id="select2-data-18-z61z">Select</option>
              <option>English</option>
              <option>Arabic</option>
            </select>
            <span
              class="select2 select2-container select2-container--default"
              dir="ltr"
              data-select2-id="select2-data-17-rz5i"
              style={{ width: "100%" }}
            >
              <span class="selection">
                <span
                  class="select2-selection select2-selection--single"
                  role="combobox"
                  aria-haspopup="true"
                  aria-expanded="false"
                  tabindex="0"
                  aria-disabled="false"
                  aria-labelledby="select2-auxl-container"
                  aria-controls="select2-auxl-container"
                >
                  <span
                    class="select2-selection__rendered"
                    id="select2-auxl-container"
                    role="textbox"
                    aria-readonly="true"
                    title="Select"
                  >
                    Select
                  </span>
                  <span class="select2-selection__arrow" role="presentation">
                    <b role="presentation"></b>
                  </span>
                </span>
              </span>
              <span class="dropdown-wrapper" aria-hidden="true"></span>
            </span>
          </div>
        </div>

        <div class="col-md-6">
          <div class="mb-3 ">
            <label class="form-label">
              Source <span class="text-danger"> *</span>{" "}
            </label>
            <select
              class="select select2-hidden-accessible"
              data-select2-id="select2-data-19-7vh8"
              tabindex="-1"
              aria-hidden="true"
            >
              <option data-select2-id="select2-data-21-m4bn">Select</option>
              <option>Phone Calls</option>
              <option>Social Media</option>
              <option>Refferal Sites</option>
              <option>Web Analytics</option>
              <option>Previous Purchase</option>
            </select>
            <span
              class="select2 select2-container select2-container--default"
              dir="ltr"
              data-select2-id="select2-data-20-5lxq"
              style={{ width: "100%" }}
            >
              <span class="selection">
                <span
                  class="select2-selection select2-selection--single"
                  role="combobox"
                  aria-haspopup="true"
                  aria-expanded="false"
                  tabindex="0"
                  aria-disabled="false"
                  aria-labelledby="select2-xgcv-container"
                  aria-controls="select2-xgcv-container"
                >
                  <span
                    class="select2-selection__rendered"
                    id="select2-xgcv-container"
                    role="textbox"
                    aria-readonly="true"
                    title="Select"
                  >
                    Select
                  </span>
                  <span class="select2-selection__arrow" role="presentation">
                    <b role="presentation"></b>
                  </span>
                </span>
              </span>
              <span class="dropdown-wrapper" aria-hidden="true"></span>
            </span>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button
          type="button"
          class="btn btn-light me-2"
          data-bs-dismiss="modal"
        >
          Cancel
        </button>
        <button type="submit" class="btn btn-primary">
          Save{" "}
        </button>
      </div>
    </>
  );
}
