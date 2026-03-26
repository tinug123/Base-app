import React from "react";

const InputFormComponent = ({
  error = false,
  IsHidden = false,
  InputName = "",
  InputClassText = "",
  LabelClassText = "",
  LabelText,
  Inputvalue,
  IsMandatory = false,
  IsInfoTilte = false,
  Isdisabled = false,
  HandelonChange,
  HandleOnBlur = null,
  fieldType = "text",
  placeholderText = "",
  SubLabelText = "",
  InfoTilte = "",
  maxLength = 500,
  ...props
}) => {
  return (
    <div className="mb-3">
      {LabelText ? (
        <label className={`form-label ${LabelClassText}`}>
          {LabelText}
          {IsMandatory && <span className="text-danger"> *</span>}
          {IsInfoTilte && (
            <span class="text-info" title={InfoTilte}>
              {" "}
              <i class="fa fa-exclamation-circle"></i>
            </span>
          )}
        </label>
      ) : (
        <></>
      )}
      {SubLabelText ? (
        <>
          <br />
          <small className="bg-body-secondary">{SubLabelText}</small>
        </>
      ) : (
        <></>
      )}

      <input
        className={`form-control ${InputClassText}`}
        type={fieldType}
        disabled={Isdisabled}
        name={InputName}
        value={Inputvalue}
        placeholder={placeholderText}
        onChange={(e) => HandelonChange(e)}
        hidden={IsHidden}
        maxLength={maxLength}
        {...props}
        onBlur={HandleOnBlur ? (e) => HandleOnBlur(e) : undefined}
      />
      {error && <span className="text-danger">{error}</span>}
    </div>
  );
};

export default InputFormComponent;
