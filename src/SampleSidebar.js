import React from "react";

export default function SampleSidebar() {
  return (
    <>
      <div id="global-loader" style={{ display: "none" }}>
        <div className="page-loader"></div>
      </div>

      {/* <!-- Main Wrapper --> */}

      {/* <!-- Page Wrapper --> * */}
      {/* <!-- Breadcrumb --> */}
      <div className="d-md-flex d-block align-items-center justify-content-between page-breadcrumb mb-3">
        <div className="my-auto mb-2">
          <h2 className="mb-1">Asset Category</h2>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <a href="index.html">
                  <i className="ti ti-smart-home"></i>
                </a>
              </li>
              <li className="breadcrumb-item">Administration</li>
              <li className="breadcrumb-item active" aria-current="page">
                Asset Category
              </li>
            </ol>
          </nav>
        </div>
        <div className="d-flex my-xl-auto right-content align-items-center flex-wrap ">
          <div className="mb-2">
            <a
              href="#"
              data-bs-toggle="modal"
              data-bs-target="#add_assets"
              className="btn btn-primary d-flex align-items-center"
            >
              <i className="ti ti-circle-plus me-2"></i>Add Category
            </a>
          </div>
          <div className="ms-2 head-icons">
            <a
              href="#"
              className=""
              data-bs-toggle="tooltip"
              data-bs-placement="top"
              data-bs-original-title="Collapse"
              id="collapse-header"
            >
              <i className="ti ti-chevrons-up"></i>
            </a>
          </div>
        </div>
      </div>
      {/* <!-- /Breadcrumb -->

				<!-- Assets Lists --> */}
      <div className="card">
        <div className="card-header d-flex align-items-center justify-content-between flex-wrap row-gap-3">
          <h5>Asset Category List</h5>
        </div>
        <div className="card-body p-0">
          <div className="custom-datatable-filter table-responsive">
            <table className="table datatable">
              <thead className="thead-light">
                <tr>
                  <th className="no-sort">
                    <div className="form-check form-check-md">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="select-all"
                      />
                    </div>
                  </th>
                  <th>Category Name</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="form-check form-check-md">
                      <input className="form-check-input" type="checkbox" />
                    </div>
                  </td>
                  <td>
                    <h6 className="fs-14 fw-medium">Laptops</h6>
                  </td>
                  <td>
                    <span className="badge badge-success d-inline-flex align-items-center badge-xs">
                      <i className="ti ti-point-filled me-1"></i>Active
                    </span>
                  </td>
                  <td>
                    <div className="action-icon d-inline-flex">
                      <a
                        href="#"
                        className="me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#edit_assets"
                      >
                        <i className="ti ti-edit"></i>
                      </a>
                      <a
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#delete_modal"
                      >
                        <i className="ti ti-trash"></i>
                      </a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="form-check form-check-md">
                      <input className="form-check-input" type="checkbox" />
                    </div>
                  </td>
                  <td>
                    <h6 className="fs-14 fw-medium">Mobile Phones </h6>
                  </td>
                  <td>
                    <span className="badge badge-success d-inline-flex align-items-center badge-xs">
                      <i className="ti ti-point-filled me-1"></i>Active
                    </span>
                  </td>
                  <td>
                    <div className="action-icon d-inline-flex">
                      <a
                        href="#"
                        className="me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#edit_assets"
                      >
                        <i className="ti ti-edit"></i>
                      </a>
                      <a
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#delete_modal"
                      >
                        <i className="ti ti-trash"></i>
                      </a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="form-check form-check-md">
                      <input className="form-check-input" type="checkbox" />
                    </div>
                  </td>
                  <td>
                    <h6 className="fs-14 fw-medium">Office Furnitures</h6>
                  </td>
                  <td>
                    <span className="badge badge-success d-inline-flex align-items-center badge-xs">
                      <i className="ti ti-point-filled me-1"></i>Active
                    </span>
                  </td>
                  <td>
                    <div className="action-icon d-inline-flex">
                      <a
                        href="#"
                        className="me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#edit_assets"
                      >
                        <i className="ti ti-edit"></i>
                      </a>
                      <a
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#delete_modal"
                      >
                        <i className="ti ti-trash"></i>
                      </a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="form-check form-check-md">
                      <input className="form-check-input" type="checkbox" />
                    </div>
                  </td>
                  <td>
                    <h6 className="fs-14 fw-medium">Printers</h6>
                  </td>
                  <td>
                    <span className="badge badge-success d-inline-flex align-items-center badge-xs">
                      <i className="ti ti-point-filled me-1"></i>Active
                    </span>
                  </td>
                  <td>
                    <div className="action-icon d-inline-flex">
                      <a
                        href="#"
                        className="me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#edit_assets"
                      >
                        <i className="ti ti-edit"></i>
                      </a>
                      <a
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#delete_modal"
                      >
                        <i className="ti ti-trash"></i>
                      </a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="form-check form-check-md">
                      <input className="form-check-input" type="checkbox" />
                    </div>
                  </td>
                  <td>
                    <h6 className="fs-14 fw-medium">Keyboards</h6>
                  </td>
                  <td>
                    <span className="badge badge-success d-inline-flex align-items-center badge-xs">
                      <i className="ti ti-point-filled me-1"></i>Active
                    </span>
                  </td>
                  <td>
                    <div className="action-icon d-inline-flex">
                      <a
                        href="#"
                        className="me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#edit_assets"
                      >
                        <i className="ti ti-edit"></i>
                      </a>
                      <a
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#delete_modal"
                      >
                        <i className="ti ti-trash"></i>
                      </a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="form-check form-check-md">
                      <input className="form-check-input" type="checkbox" />
                    </div>
                  </td>
                  <td>
                    <h6 className="fs-14 fw-medium">Mouse</h6>
                  </td>
                  <td>
                    <span className="badge badge-success d-inline-flex align-items-center badge-xs">
                      <i className="ti ti-point-filled me-1"></i>Active
                    </span>
                  </td>
                  <td>
                    <div className="action-icon d-inline-flex">
                      <a
                        href="#"
                        className="me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#edit_assets"
                      >
                        <i className="ti ti-edit"></i>
                      </a>
                      <a
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#delete_modal"
                      >
                        <i className="ti ti-trash"></i>
                      </a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="form-check form-check-md">
                      <input className="form-check-input" type="checkbox" />
                    </div>
                  </td>
                  <td>
                    <h6 className="fs-14 fw-medium">Headsets</h6>
                  </td>
                  <td>
                    <span className="badge badge-success d-inline-flex align-items-center badge-xs">
                      <i className="ti ti-point-filled me-1"></i>Active
                    </span>
                  </td>
                  <td>
                    <div className="action-icon d-inline-flex">
                      <a
                        href="#"
                        className="me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#edit_assets"
                      >
                        <i className="ti ti-edit"></i>
                      </a>
                      <a
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#delete_modal"
                      >
                        <i className="ti ti-trash"></i>
                      </a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="form-check form-check-md">
                      <input className="form-check-input" type="checkbox" />
                    </div>
                  </td>
                  <td>
                    <h6 className="fs-14 fw-medium">Scanners</h6>
                  </td>
                  <td>
                    <span className="badge badge-danger d-inline-flex align-items-center badge-xs">
                      <i className="ti ti-point-filled me-1"></i>Inactive
                    </span>
                  </td>
                  <td>
                    <div className="action-icon d-inline-flex">
                      <a
                        href="#"
                        className="me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#edit_assets"
                      >
                        <i className="ti ti-edit"></i>
                      </a>
                      <a
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#delete_modal"
                      >
                        <i className="ti ti-trash"></i>
                      </a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="form-check form-check-md">
                      <input className="form-check-input" type="checkbox" />
                    </div>
                  </td>
                  <td>
                    <h6 className="fs-14 fw-medium">Projectors</h6>
                  </td>
                  <td>
                    <span className="badge badge-success d-inline-flex align-items-center badge-xs">
                      <i className="ti ti-point-filled me-1"></i>Active
                    </span>
                  </td>
                  <td>
                    <div className="action-icon d-inline-flex">
                      <a
                        href="#"
                        className="me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#edit_assets"
                      >
                        <i className="ti ti-edit"></i>
                      </a>
                      <a
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#delete_modal"
                      >
                        <i className="ti ti-trash"></i>
                      </a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="form-check form-check-md">
                      <input className="form-check-input" type="checkbox" />
                    </div>
                  </td>
                  <td>
                    <h6 className="fs-14 fw-medium">Tablets</h6>
                  </td>
                  <td>
                    <span className="badge badge-success d-inline-flex align-items-center badge-xs">
                      <i className="ti ti-point-filled me-1"></i>Active
                    </span>
                  </td>
                  <td>
                    <div className="action-icon d-inline-flex">
                      <a
                        href="#"
                        className="me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#edit_assets"
                      >
                        <i className="ti ti-edit"></i>
                      </a>
                      <a
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#delete_modal"
                      >
                        <i className="ti ti-trash"></i>
                      </a>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

    
      {/* <!-- /Page Wrapper -->

		<!-- Add Assets --> */}
      <div className="modal fade" id="add_assets">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add Category</h4>
              <button
                type="button"
                className="btn-close custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="ti ti-x"></i>
              </button>
            </div>
            <form action="asset-categories.html">
              <div className="modal-body pb-0">
                <div className="row">
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Category Name</label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3 ">
                      <label className="form-label">Status</label>
                      <select className="select">
                        <option>Select</option>
                        <option>Active</option>
                        <option>Inactive</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-light me-2"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Add Category
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* <!-- /Add Assets -->

		<!-- Edit Assets --> */}
      <div className="modal fade" id="edit_assets">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Edit Category</h4>
              <button
                type="button"
                className="btn-close custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="ti ti-x"></i>
              </button>
            </div>
            <form action="asset-categories.html">
              <div className="modal-body pb-0">
                <div className="row">
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Category Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value="Office Furnitures"
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3 ">
                      <label className="form-label">Status</label>
                      <select className="select">
                        <option>Select</option>
                        <option selected>Active</option>
                        <option>Inactive</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-light me-2"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* <!-- /Edit Assets --> */}

      {/* <!-- Delete Modal --> */}
      <div className="modal fade" id="delete_modal">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body text-center">
              <span className="avatar avatar-xl bg-transparent-danger text-danger mb-3">
                <i className="ti ti-trash-x fs-36"></i>
              </span>
              <h4 className="mb-1">Confirm Delete</h4>
              <p className="mb-3">
                You want to delete all the marked items, this cant be undone
                once you delete.
              </p>
              <div className="d-flex justify-content-center">
                <a
                  href="#"
                  className="btn btn-light me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </a>
                <a href="asset-categories.html" className="btn btn-danger">
                  Yes, Delete
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- /Delete Modal --> */}
    </>
  );
}
