import React, { useEffect } from "react";
import { generateGuid } from "./kendo_common";

export const KendoDropdown = ({
  name,
  url,
  data,
  dataTextField,
  dataValueField,
  value,
  required,
  searchable,
  placeholder,
  onValidate,
  onChange,
  isReadOnly,
}) => {
  useEffect(() => {
    var dropdown = $(`#${name}`).data("kendoDropDownList");
    if (dropdown) {
      dropdown.destroy();
    }

    $(`#${name}`)
      .kendoDropDownList({
        filter: searchable && "contains",
        dataTextField: dataTextField,
        dataValueField: dataValueField,
        optionLabel: placeholder || "",
        change: function (e) {
          var selValue = this.value();
          $("#hdn-" + name).val(selValue);
          if (onChange) {
            onChange(selValue);
          }
          if (required && onValidate) {
            onValidate(name, $("#hdn-" + name).val());
          }
          if (required && !onValidate) {
            console.error(`function onValidate missing for field "${name}"`);
          }
        },
        value: value,
        dataSource: url
          ? {
              transport: {
                read: {
                  url: url,
                },
              },
            }
          : data || [],
      })
      .data("kendoDropDownList")
      .setOptions({
        fillMode: "outline",
      });
  }, [data]);

  useEffect(() => {
    let dropdown = $(`#${name}`).data("kendoDropDownList");
    dropdown.enable(isReadOnly);
  }, [isReadOnly]);

  useEffect(() => {
    if (value != null && value != undefined) {
      var Select = $(`#${name}`).data("kendoDropDownList");
      Select.value(value);
      $(`#hdn-${name}`).val(value);
    }
  }, [value]);

  return (
    <>
      <input
        type="text"
        id={"hdn-" + name}
        name={name}
        defaultValue={value || ""}
        data-required={required || false}
        style={{ display: "none" }}
      />
      <input id={`${name}`} />
    </>
  );
};

export const disableKendoDropdown = (id, isdisable) => {
  let d = $(id).data("kendoDropDownList");

  if (d) {
    d.enable(isdisable);
  }
};

export const getKendoDropdownVal = ({ id }) => {
  return $(id).data("kendoDropDownList").value();
};
