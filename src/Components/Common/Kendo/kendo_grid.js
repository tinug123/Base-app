import React, { useContext, useEffect } from "react";
import { AuthContext } from "../AuthContext";

export const KendoGrid = ({
  name,
  url,
  data,
  schema,
  columns,
  serverPaging,
  serverFiltering,
  serverSorting,
  filterable,
  sortable,
  paggable,
  scrollable,
  height,
  disableToolbar,
  exportFileName,
  showOptions = true,
  width,
  groupable,
  onEditClick,
  onUserBasedEditClick,
  onUserBasedDeleteClick,
  onEyeClick,
  onApprovalClick,
  onAddClick,
  onSaveClick = () => {},
  onDeleteClick,
  showEdit = false,
  showUserBasedDelete = false,
  showUserBasedEdit = false,
  showEye = false,
  showApproval = false,
  ShowStartBtn = false,
  ShowStartedBtn = false,
  ShowApprovedBtn = false,
  ShowView = false,
  showADD = false,
  showSave = false,
  showDelete = false,
  onDataBound,
  refreshWhen,
  disableExportExcel,
  optionWidth,
  enableRowReorderable,
  onRowReorder,
  toolBar,
  HeaderTitle = "",
  SaveText = "",
  OnSelectChange = () => {},
  onStartClick,
  onApprovedClick,
  onStartedClick,
  onViewClick,
}) => {
  const getFormattedDateTime = () => {
    const now = new Date();

    const year = now.getFullYear();
    const month = ("0" + (now.getMonth() + 1)).slice(-2); // Months are 0-indexed
    const date = ("0" + now.getDate()).slice(-2);
    const hours = ("0" + now.getHours()).slice(-2);
    const minutes = ("0" + now.getMinutes()).slice(-2);
    const seconds = ("0" + now.getSeconds()).slice(-2);

    return `${year}-${month}-${date}, ${hours}-${minutes}-${seconds}`;
  };
  const { cookies } = useContext(AuthContext);
  useEffect(() => {
    //kenod grid options
    if (showOptions) {
      var Id = columns[0].field;
      var options = {
        template: function (e) {
          let edit =
            showEdit == false
              ? ""
              : e?.IsApprovalCompleted == 1
              ? ""
              : `<a href="javascript:void(0);" id="k-grd-${name}-edit-${e[Id]}" title="Edit"><i class="k-icon k-i-pencil k-color-info k-grid-edit m-2" ></i></a>`;
          let UserBasededit =
            showUserBasedEdit == false
              ? ""
              : e?.IsApprovalCompleted == 1 || e?.CreatedBy !== cookies?.id
              ? ""
              : `<a href="javascript:void(0);" id="k-grd-${name}-Useredit-${e[Id]}" title="Edit"><i class="k-icon k-i-pencil k-color-info k-grid-edit m-2" ></i></a>`;

          let eye =
            showEye == false
              ? ""
              : e?.IsApprovalCompleted == 1
              ? `<a href="javascript:void(0);" id="k-grd-${name}-eye-${e[Id]}" title="View"><i class="k-icon k-i-eye k-grid-eye m-2" ></i></a>`
              : "";
          let View =
            ShowView == false
              ? ""
              : e?.IsApprovalCompleted == 1
              ? `<a href="javascript:void(0);" id="k-grd-${name}-eye-${e[Id]}" title="View"><i class="k-icon k-i-eye k-grid-eye m-2" ></i></a>`
              : "";
          let Approval =
            showApproval == false
              ? ""
              : e?.IsApproval == 1
              ? `<a href="javascript:void(0);" id="k-grd-${name}-check-${e[Id]}" title="Approve"><i class="k-icon k-i-check-outline k-grid-check m-2" ></i></a>`
              : "";
          let startbtn =
            ShowStartBtn == false
              ? ""
              : // : `   <a href="FixtureCalibrationCreate"  style="color: #fff;" class="btn btn-danger btn-sm" >Start</a>`;
              e?.IsApproval == 1 ||
                e?.IsApprovalCompleted == 1 ||
                e?.CreatedBy !== cookies?.id
              ? ""
              : e?.IsStarted == 1
              ? ""
              : `<a href="javascript:void(0);" id="k-grd-${name}-start-${e[Id]}" title="Start"><i class="k-icon k-i-play-sm"></i></a>`;
          let startedbtn =
            ShowStartedBtn == false
              ? ""
              : // : `   <a href="FixtureCalibrationCreate"  style="color: #fff;" class="btn btn-danger btn-sm" >Start</a>`;
              e?.IsApproval == 1 || e?.IsApprovalCompleted == 1
              ? ""
              : e?.IsStarted == 0
              ? ""
              : `<a href="javascript:void(0);" id="k-grd-${name}-started-${e[Id]}" title="Saved"><i class="fa-solid fa-retweet"></i></a>`;

          let approvedbtn =
            ShowApprovedBtn == false
              ? ""
              : // : `   <a href="FixtureCalibrationCreate"  style="color: #fff;" class="btn btn-danger btn-sm" >Start</a>`;

                `<a href="javascript:void(0);" id="k-grd-${name}-approved-${e[Id]}" style="color: #fff000;" class="btn btn-danger btn-sm" >Approved</a>`;

          let del =
            showDelete == false
              ? ""
              : e?.IsApprovalCompleted == 1
              ? ""
              : `<a href="javascript:void(0);" id="k-grd-${name}-delete-${e[Id]}" title="Delete"><i class="k-icon k-i-trash k-color-error k-grid-delete m-2"></i></a>`;
          let Userdel =
            showUserBasedDelete == false
              ? ""
              : e?.IsApprovalCompleted == 1 || e?.CreatedBy !== cookies?.id
              ? ""
              : `<a href="javascript:void(0);" id="k-grd-${name}-Userdelete-${e[Id]}" title="Delete"><i class="k-icon k-i-trash k-color-error k-grid-delete m-2"></i></a>`;
          return `<div style="text-align:center">
            ${Approval} ${edit} ${UserBasededit} ${del}${Userdel} ${startbtn} ${eye} ${startedbtn} ${approvedbtn} ${View}
            </div>`;
        },
        title: "Option",
        width: optionWidth || "100px",
      };

      if (columns.find((e) => e.title == "Option") == null) {
        columns.push(options);
      }
    }

    let toolBar = [
      {
        name: "Header",
        template: `
     <h4 >${HeaderTitle}</h4>
      `,
      },
      {
        name: "excel",
        template: `
    <button class="k-button k-grid-excel btn-excel">
      <span class="k-icon k-i-file-excel"></span>
    </button>
  `,
      },
      "search",
      {
        name: "Add",
        template: `
        <a href="javascript:void(0);" class="btn btn-danger btn-sm"
        id="k-grd-${name}-Add" title="Add"  ><i class="k-icon k-i-add k-grid-edit " ></i></a>
      `,
      },
      {
        name: "Save",
        template: `
            <a href="javascript:void(0);" class="btn btn-danger btn-sm"
            id="k-grd-${name}-Save" title="Save">
                <i class="la la-save mt-1"></i> ${SaveText}
            </a>
        `,
      },
    ];
    if (disableExportExcel) {
      toolBar = toolBar.filter((item) => item.name !== "excel");
    }
    if (!showADD) {
      toolBar = toolBar.filter((item) => item.name !== "Add");
    }
    if (!showSave) {
      toolBar = toolBar.filter((item) => item.name !== "Save");
    }

    let kgrid1 = $(`#${name}`).data("kendoGrid");
    if (kgrid1) {
      kgrid1.destroy();
      $(`#${name}`).empty();
    }
    $(`#${name}`).kendoGrid({
      dataSource: {
        transport: url && {
          read: url,
        },
        data: !url && (data || []),
        schema: {
          model: {
            fields: schema,
          },
        },
        pageSize: 10,
        serverPaging: serverPaging || false,
        serverFiltering: serverFiltering || false,
        serverSorting: serverSorting || false,
      },

      resizable: true,
      columnMenu: true,
      // scrollable: {
      //   virtual: true,
      // },
      width: width || "auto",
      height: height && height,
      scrollable: scrollable || true,
      filterable: filterable || false,
      sortable: sortable || true,
      toolbar: !disableToolbar && toolBar,
      reorderable: {
        rows: enableRowReorderable,
      },
      rowReorder: function (e) {
        if (enableRowReorderable && onRowReorder) {
          let pId = $(e.row).find("td:first").text();
          onRowReorder(pId, e.newIndex, e.oldIndex);
        }
      },
      persistSelection: true,
      change: OnSelectChange,
      excel: {
        fileName: `${exportFileName}-${getFormattedDateTime()}`,
        proxyURL: "https://demos.telerik.com/kendo-ui/service/export",
        filterable: false,
        paggable: false,
        allPages: true,
      },
      pageable: !(paggable == false) && {
        pageSizes: [5, 10, 50, 100],
        buttonCount: 5,
        info: true,
        numeric: true,
      },
      columns: columns,
      dataBound: function (e) {
        if (this.dataSource.view().length === 0) {
          const emptyRowHtml = `<tr><td colspan="${columns.length}" style="text-align:center;">No data available</td></tr>`;
          $(`#${name} .k-grid-content tbody`).html(emptyRowHtml);
        } else {
          if (showOptions) {
            const grid = this;
            grid.dataSource.data().forEach((dataItem) => {
              $(`#k-grd-${name}-edit-${dataItem[columns[0].field]}`).on(
                "click",
                () => {
                  $(".modal-backdrop").removeClass("modal-backdrop");
                  onEditClick && onEditClick(dataItem);
                }
              );
              $(`#k-grd-${name}-Useredit-${dataItem[columns[0].field]}`).on(
                "click",
                () => {
                  $(".modal-backdrop").removeClass("modal-backdrop");
                  onUserBasedEditClick && onUserBasedEditClick(dataItem);
                }
              );
              $(`#k-grd-${name}-eye-${dataItem[columns[0].field]}`).on(
                "click",
                () => {
                  $(".modal-backdrop").removeClass("modal-backdrop");
                  onEyeClick && onEyeClick(dataItem);
                }
              );
              $(`#k-grd-${name}-eye-${dataItem[columns[0].field]}`).on(
                "click",
                () => {
                  $(".modal-backdrop").removeClass("modal-backdrop");
                  onViewClick && onViewClick(dataItem);
                }
              );
              $(`#k-grd-${name}-check-${dataItem[columns[0].field]}`).on(
                "click",
                () => {
                  $(".modal-backdrop").removeClass("modal-backdrop");
                  onApprovalClick && onApprovalClick(dataItem);
                }
              );

              $(`#k-grd-${name}-Userdelete-${dataItem[columns[0].field]}`).on(
                "click",
                () => {
                  $(".modal-backdrop").removeClass("modal-backdrop");
                  onUserBasedDeleteClick && onUserBasedDeleteClick(dataItem);
                }
              );
              $(`#k-grd-${name}-delete-${dataItem[columns[0].field]}`).on(
                "click",
                () => {
                  $(".modal-backdrop").removeClass("modal-backdrop");
                  onDeleteClick && onDeleteClick(dataItem);
                }
              );
              $(`#k-grd-${name}-started-${dataItem[columns[0].field]}`).on(
                "click",
                () => {
                  $(".modal-backdrop").removeClass("modal-backdrop");
                  onStartedClick && onStartedClick(dataItem);
                }
              );
              $(`#k-grd-${name}-approved-${dataItem[columns[0].field]}`).on(
                "click",
                () => {
                  $(".modal-backdrop").removeClass("modal-backdrop");
                  onApprovedClick && onApprovedClick(dataItem);
                }
              );
              $(`#k-grd-${name}-start-${dataItem[columns[0].field]}`).on(
                "click",
                () => {
                  $(".modal-backdrop").removeClass("modal-backdrop");
                  onStartClick && onStartClick(dataItem);
                }
              );
            });
          }
        }
        if (showADD) {
          $(`#k-grd-${name}-Add`).on("click", () => {
            $(".modal-backdrop").removeClass("modal-backdrop");
            onAddClick && onAddClick(0);
          });
        }
        if (showSave) {
          $(`#k-grd-${name}-Save`).on("click", () => {
            $(".modal-backdrop").removeClass("modal-backdrop");
            onSaveClick && onSaveClick(0);
          });
        }

        onDataBound && onDataBound(e);
        if (scrollable || true) {
        }
      },
    });
  }, [data, refreshWhen]);

  return <div id={name}></div>;
};

export const RefreshKendoGrid = (name) => {
  let kgrid = $(`#${name}`).data("kendoGrid");
  if (kgrid) {
    kgrid.dataSource.read();
  }
};
