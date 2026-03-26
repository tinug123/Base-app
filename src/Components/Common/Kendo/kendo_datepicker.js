import { generateGuid } from "./kendo_common"
import { useEffect } from "react"

export const KendoDatePicker = ({ name, value, required, onChange }) => {
   const guid = generateGuid()

   useEffect(() => {
      var today = new Date()
      $(`#datepicker`).kendoDatePicker({
         value: value !== "" ? value : today,
         componentType: "modern",
         change: function (e) {
            var value = this.value()
            onChange(value)
         },
      })
   }, [])

   return (
      <>
         <input id={`datepicker`} />
      </>
   )
}
