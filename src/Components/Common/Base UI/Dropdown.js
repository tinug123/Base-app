import React from "react";

export const Dropdown = ({
    data,
    placeholder,
    name,
    value,
    reg,
    initialVal,
    disabled,
    HandleChange,
    className,
    error = false, LabelText, IsMandatory = false
}) => {
    return (


        <div className="form-group mb-2">
            {LabelText ?(<label className="form-label">
                {LabelText}
                {IsMandatory && (
                    <span className="text-danger"> *</span>
                )}

            </label>):(<></>)}
            
            <select
                className={`form-select form-control ${className}`}
                name={name}
                value={value}
                ref={reg}
                id={name}
                disabled={disabled}
                onChange={HandleChange}
            >
                <option disabled selected value={initialVal != null ? initialVal : ""}>
                    {placeholder}
                </option>
                {data != null && data.length > 0 ? (
                    data.map((v, i) => {
                        return (
                            <option key={i} value={v.value}>
                                {v.key}
                            </option>
                        );
                    })
                ) : (
                    <></>
                )}
            </select>
            {error && error && (
                <span className="text-danger" id="errOperationNumber">
                    {error}
                </span>
            )}
        </div>


    );
};

