import React, { useEffect } from "react";
import { generateGuid } from "./kendo_common";

export const KendoFileUpload = ({ name, saveUrl, removeUrl }) => {
  var guid = generateGuid();

  useEffect(() => {
    let fileupload = $(`#${guid}-${name}`).data("kendoUpload");
    if (fileupload) {
      fileupload.destroy();
    }
    $(`#${guid}-${name}`).kendoUpload({
      async: {
        saveUrl: saveUrl,
        removeUrl: removeUrl,
        autoUpload: true,
      },
      success: function (e) {
        if (e && e.response && e.response.Content && e.response.Content != "") {
          if (e.response.Content.includes("remove:")) {
            let fileName = e.response.Content.split(":")[1].split(".")[0];
            let uploadFiles = $(`#hdn-${name}`).val().split(",");
            let indx = uploadFiles.findIndex((x) => x.includes(fileName));
            if (indx != -1) {
              uploadFiles = uploadFiles.splice(indx, 1);
            }
            let fileString = uploadFiles.join(",");
            $(`#hdn-${name}`).val(fileString);
          } else {
            let uploadFiles = $(`#hdn-${name}`).val();
            if (uploadFiles != "") {
              uploadFiles = uploadFiles + "," + e.response.Content;
            } else {
              uploadFiles = e.response.Content;
            }
            $(`#hdn-${name}`).val(uploadFiles);
          }
        }
      },
    });
  }, []);

  return (
    <>
      <input
        type="text"
        name={name}
        id={`hdn-${name}`}
        style={{ display: "none" }}
      />
      <input id={`${guid}-${name}`} type="file" />
    </>
  );
};
