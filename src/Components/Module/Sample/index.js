import React, { useState } from "react";
import { KendoGrid } from "../../Common/Kendo/kendo_grid";
import Offcanvas from "../../Common/Base UI/Offcanvas";
import Toast from "../../Common/Base UI/Toastify";
import Create from "./Create";

export default function SampleIndex() {
  const sampleData = [
    { ID: 1, Name: "Tool 1", Description: "Description of Tool 1" },
    { ID: 2, Name: "Tool 2", Description: "Description of Tool 2" },
    { ID: 3, Name: "Tool 3", Description: "Description of Tool 3" },
    { ID: 4, Name: "Tool 4", Description: "Description of Tool 4" },
    { ID: 5, Name: "Tool 5", Description: "Description of Tool 5" },
  ];
  const [DataGridList, setDataGridList] = useState(sampleData);
  const offcanvasContent = {
    text: "Some text as placeholder. In real life you can have the elements you have chosen. Like, text, images, lists, etc.",
    list: [
      "Nemo enim ipsam voluptatem quia aspernatur",
      "Neque porro quisquam est, qui dolorem",
      "Quis autem vel eum iure qui in ea",
    ],
  };

  const triggerToaster = () => {
    Toast("something want wrong please try again", "success");
  };

  return (
    <>
      <button
        className="btn btn-primary"
        data-bs-toggle="offcanvas"
        data-bs-target={`#offcanvasRight`}
        aria-controls={"offcanvasRight"}
      >
        offcanvasBottom
      </button>
      <button className="btn btn-primary" onClick={triggerToaster}>
        Toaster
      </button>

      <KendoGrid
        name={"ToolMasterTableList"}
        columns={[
          { title: "ID", field: "ID", hidden: true },
          { title: "Name", field: "Name" },
          { title: "Description", field: "Description" },
        ]}
        data={DataGridList}
        exportFileName={"Basic Holder"}
        HeaderTitle="Basic Holder"
      />

      <Offcanvas
        id="offcanvasRight"
        label="Create"
        position="end"
        content={<Create />}
      />
    </>
  );
}
