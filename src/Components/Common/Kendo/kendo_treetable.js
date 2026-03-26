import React, { useEffect } from "react";
import { generateGuid } from "./kendo_common";
import { json } from "react-router-dom";

export const KendoTreeTable = ({
  name,
  parentTableUrl,
  parentTableData = [],
  parentTableColumns,
  schema,
  childTableUrl,
  childTableColumns,
  serverPaging,
  serverFiltering,
  serverSorting,
  filterable,
  sortable,
  scrollable,
  showParentOptions,
  onParentEditClick,
  onParentDonwloadClick,
  onParentDeleteClick,
  showChildOptions,
  onChildEditClick,
  onChildAddClick,
  onChildEyeClick,
  onChildDeleteClick,
  showParentEdit,
  showParentDownloadIcon = false,
  showParentDelete,
  showChildAdd,
  showChildEdit,
  showChildEye = false,
  showChildDelete,
  showChildAddButton,
  showChildSearch,
  onAddChild,
  refreshWhen,
  disableToolbar,
  showADD = false,
  HeaderTitle = "",
  disableExportExcel,
  exportFileName,
  onAddClick,
  showAdditionalChildEye = false,
  onAdditionalChildEyeClick,
  onDataBound = () => {},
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

  var guId = generateGuid();
  useEffect(() => {
    //kenod grid options
    if (showParentOptions || false) {
      var parentId = parentTableColumns[0].field;
      var options = {
        template: function (e) {
          let edit = "";
          if (!(showParentEdit === false)) {
            edit = `<a href="javascript:void(0)"  id="k-grd-${name}-edit-${e[parentId]}" title="Edit"><i class="k-icon k-i-pencil k-color-info k-grid-edit m-2"></i></a>`;
          }
          let DownloadIcon = "";
          if (!(showParentDownloadIcon === false)) {
            DownloadIcon = `<a href="javascript:void(0)"  id="k-grd-${name}-DownloadIcon-${e[parentId]}" title="download"><i class="k-icon k-i-download k-color-info k-grid-download m-2"></i></a>`;
          }

          let del = "";
          if (!(showParentDelete === false)) {
            del = ` <a href="javascript:void(0)"  id="k-grd-${name}-delete-${e[parentId]}" title="Delete"><i class="k-icon k-i-trash k-color-error k-grid-delete m-2" ></i></a>`;
          }
          return `<div style='text-align:center'>
                  ${edit}
                  ${del}
                  ${DownloadIcon}
                </div>`;
        },
        title: "Option",
        width: "100px",
      };

      if (parentTableColumns.find((e) => e.title == "Option") == null) {
        parentTableColumns.push(options);
      }
    }

    if (showChildOptions) {
      var Id = childTableColumns[0].field;
      var childoptions = {
        template: function (e) {
          let edit = "";
          if (!(showChildEdit === false) && e[Id] != 1) {
            edit = `<a href="javascript:void(0);" id="k-grd-${name}-child-edit-${e[Id]}" title="Edit"><i class="k-icon k-i-pencil k-color-info k-grid-edit m-2"></i></a>`;
          }
          let eye = "";
          if (!(showChildEye === false) && e[Id] != 1) {
            eye = `<a href="javascript:void(0);" id="k-grd-${name}-child-eye-${e[Id]}" title="view"><i class="k-icon k-i-eye k-grid-eye m-2"></i></a>`;
          }
          let del = "";
          if (!(showChildDelete == false) && e[Id] != 1) {
            del = `<a href="javascript:void(0)" id="k-grd-${name}-child-delete-${e[Id]}" title="Delete"><i class="k-icon k-i-trash k-color-error k-grid-delete m-2" ></i></a>`;
          }
          let add = "";
          if (showChildAdd == true) {
            add = ` <a href="javascript:void(0)"  id="k-grd-${name}-delete-${e[parentId]}" title="Add"><i class="k-icon k-i-plus  k-grid-delete m-2" ></i></a>`;
          }
          let additionaleye = "";
          if (!(showAdditionalChildEye === false) && e[Id] != 1) {
            additionaleye = `<a href="javascript:void(0);" id="k-grd-${name}-child-additonaleye-${e[Id]}" title="Requirement Tools"><i class="fa fa-th k-grid-eye m-2"></i></a>`;
          }

          return `<div style="text-align:center">
                ${edit}
                ${del}
                ${add}
                ${eye}
                ${additionaleye}
                </div>`;
        },
        title: "Tool Layout",
        width: "100px",
      };
      if (childTableColumns.find((e) => e.title == "Tool Layout") == null) {
        childTableColumns.push(childoptions);
      }
    }

    let grd = $(`#${guId}-${name}`).data("kendoGrid");

    if (grd) {
      grd.destroy();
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
        id="k-grd-${name}-Add" title="Add" ><i class="k-icon k-i-add k-grid-edit " ></i></a>
      `,
      },
    ];
    if (disableExportExcel) {
      toolBar.splice(1, 1);
    }
    if (!showADD) {
      toolBar.splice(3, 3);
    }

    $(`#${guId}-${name}`)
      .kendoGrid({
        dataSource: {
          transport: parentTableUrl && {
            read: parentTableUrl,
          },
          data: (!parentTableUrl && parentTableData) || [],
          pageSize: 10,
          serverPaging: serverPaging || false,
          serverSorting: serverSorting || false,
        },
        resizable: true,
        columnMenu: true,

        scrollable: scrollable || false,
        filterable: filterable || false,
        sortable: sortable || true,
        pageable: {
          pageSizes: [5, 10, 50, 100],
          buttonCount: 5,
        },
        excel: {
          fileName: `${exportFileName}-${getFormattedDateTime()}`,
          proxyURL: "https://demos.telerik.com/kendo-ui/service/export",
          filterable: false,
          paggable: false,
          allPages: true,
        },
        toolbar: !disableToolbar && toolBar,
        detailInit: function (e) {
          let parentRow = e && e.data;
          let addBtn = "";
          if (showChildAddButton) {
            addBtn = $(
              `<button type="submit" class="butn-dark2 m-2" style="float:right;margin-right:6px;color:white;"><span>Add</span></button>`
            );
            addBtn.click(function () {
              if (e) {
                $(".modal-backdrop").removeClass("modal-backdrop");

                onAddChild(e.data);
              }
            });
          }
          if (childTableUrl) {
            let getId = parentTableColumns[0].field;
            let primaryId;
            if (e && e.data) {
              primaryId = e.data[getId];
            }
            let childApiurl = childTableUrl.replace(`{${getId}}`, primaryId);
            $("<div/>")
              .appendTo("<div/>")
              .append(addBtn)
              .appendTo(e.detailCell)
              .kendoGrid({
                dataSource: {
                  transport: {
                    read: childApiurl,
                  },
                  pageSize: 10,
                  serverPaging: false,
                  serverSorting: false,
                  serverFiltering: false,
                },

                // editable: "incell",
                toolbar: showChildSearch
                  ? [
                      "search",
                      // {
                      //   text: "Refresh",
                      //   className: "btn-refresh display-none",
                      // },
                    ]
                  : [
                      {
                        text: "Refresh",
                        className: "btn-refresh display-none",
                      },
                    ],
                scrollable: scrollable || false,
                sortable: true,
                pageable: {
                  pageSizes: [5, 10, 50, 100],
                  buttonCount: 5,
                },
                columns: childTableColumns,
                dataBound: function (e) {
                  if (showChildOptions) {
                    var grid = this;

                    grid.dataSource.data().forEach(function (dataItem) {
                      if (!(showChildEdit === false)) {
                        $(`#k-grd-${name}-child-edit-${dataItem[Id]}`).on(
                          "click",
                          function (e) {
                            e.preventDefault();
                            onChildEditClick({
                              parent: parentRow,
                              child: dataItem,
                            });
                            e.stopPropagation();
                          }
                        );
                      }
                      if (!(showChildAdd === false)) {
                        $(`#k-grd-${name}-child-edit-${dataItem[Id]}`).on(
                          "click",
                          function (e) {
                            e.preventDefault();
                            onChildAddClick({
                              parent: parentRow,
                              child: dataItem,
                            });
                            e.stopPropagation();
                          }
                        );
                      }
                      if (!(showChildEye === false)) {
                        $(`#k-grd-${name}-child-eye-${dataItem[Id]}`).on(
                          "click",
                          function (e) {
                            e.preventDefault();
                            onChildEyeClick({
                              parent: parentRow,
                              child: dataItem,
                            });
                            e.stopPropagation();
                          }
                        );
                      }
                      if (!(showChildDelete === false)) {
                        $(`#k-grd-${name}-child-delete-${dataItem[Id]}`).on(
                          "click",
                          function () {
                            onChildDeleteClick(dataItem);
                          }
                        );
                      }
                      if (!(showAdditionalChildEye === false)) {
                        $(
                          `#k-grd-${name}-child-additonaleye-${dataItem[Id]}`
                        ).on("click", function (e) {
                          e.preventDefault();
                          onAdditionalChildEyeClick({
                            parent: parentRow,
                            child: dataItem,
                          });
                          e.stopPropagation();
                        });
                      }
                    });
                  }
                },
              });
          }
        },
        dataBound: function (e) {
          if (showParentOptions) {
            var grid = this;
            grid.dataSource.data().forEach(function (dataItem) {
              if (!(showParentEdit === false)) {
                $(`#k-grd-${name}-edit-${dataItem[parentId]}`).on(
                  "click",
                  function (e) {
                    e.preventDefault();
                    onParentEditClick(dataItem);
                    e.stopPropagation();
                  }
                );
              }
              if (!(showParentDownloadIcon === false)) {
                $(`#k-grd-${name}-DownloadIcon-${dataItem[parentId]}`).on(
                  "click",
                  function (e) {
                    e.preventDefault();
                    onParentDonwloadClick(dataItem);
                    e.stopPropagation();
                  }
                );
              }

              if (!(showParentDelete === false)) {
                $(`#k-grd-${name}-delete-${dataItem[parentId]}`).on(
                  "click",
                  function () {
                    e.preventDefault();
                    onParentDeleteClick(dataItem);
                    // e?.stopPropagation();
                  }
                );
              }
            });
          }
          if (showADD) {
            $(`#k-grd-${name}-Add`).on("click", function () {
              $(".modal-backdrop").removeClass("modal-backdrop");

              onAddClick(0);
            });
          }
          onDataBound(e);
        },
        columns: parentTableColumns,
      })
      .on("click", ".btn-refresh", function (e) {
        var childGrid = $(e.target).closest(".k-grid").data("kendoGrid");
        childGrid.dataSource.read();
      });
  }, [refreshWhen, parentTableData?.length, parentTableData]);

  return (
    <>
      <div style={{ display: "none" }} id={"reload-" + name}></div>
      <div id={`${guId}-${name}`}></div>
    </>
  );
};
