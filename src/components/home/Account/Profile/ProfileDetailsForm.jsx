import React, {useMemo, useState} from "react";
import {useFormik} from "formik";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import {useUpdateProfileMutation} from "../../../../store/api/userApi";

const DEFAULT_VALUES = {
 name: "",
 email: "",
 phoneNumber: "",
};

const ProfileDetailsForm = ({
 initialValues = DEFAULT_VALUES,
 onSubmit,
 submitLabel,
 isSubmitting = false,
 showSkip = false,
 onSkip,
 className = "",
 skipLabel,
}) => {
 const finalSubmitLabel = submitLabel || "Save";
 const finalSkipLabel = skipLabel || "Skip";

 const formInitialValues = useMemo(
  () => ({
   ...DEFAULT_VALUES,
   ...initialValues,
  }),
  [initialValues]
 );

 const [submissionError, setSubmissionError] = useState("");
 const [updateProfile, {isLoading: isUpdating}] = useUpdateProfileMutation();

 const formik = useFormik({
  initialValues: formInitialValues,
  enableReinitialize: true,
  onSubmit: async (values, formikHelpers) => {
   setSubmissionError("");
   try {
    const response = await updateProfile(values).unwrap();
    await onSubmit?.(values, response, formikHelpers);
   } catch (error) {
    const message =
     error?.data?.message ||
     error?.error ||
     "Unable to update profile. Please try again.";
    setSubmissionError(message);
    throw error;
   }
  },
 });

 return (
  <form onSubmit={formik.handleSubmit} className={`space-y-4 ${className}`}>
   <div className="flex flex-col gap-1">
    <label className="text-[14px] text-[#97B588]">Full Name</label>
    <input
     name="name"
     type="text"
     className="bg-black/20 border border-white/20 rounded-md focus:outline-none focus:border-white/70 p-3"
     placeholder="Enter your name"
     value={formik.values.name}
     onChange={formik.handleChange}
    />
   </div>

   <div className="flex flex-col gap-1">
    <label className="text-[14px] text-[#97B588]">E-mail ID</label>
    <input
     name="email"
     type="email"
     className="bg-black/20 border border-white/20 rounded-md focus:outline-none focus:border-white/70 p-3"
     placeholder="user@example.com"
     value={formik.values.email}
     onChange={formik.handleChange}
    />
   </div>

   <div className="flex flex-col gap-1">
    <label className="text-[14px] text-[#97B588]">Phone</label>
    <div className="bg-black/20 border border-white/20 rounded-md focus-within:border-white/70 px-2 py-1">
     <PhoneInput
      international
      defaultCountry="ID"
      name="phoneNumber"
      value={formik.values.phoneNumber}
      onChange={(value) => formik.setFieldValue("phoneNumber", value || "")}
      className="phone-input-field text-white/90"
      numberInputProps={{
       className:
        "bg-transparent border-none text-white/90 focus:outline-none text-sm w-full py-2",
      }}
     />
    </div>
   </div>

   {submissionError && (
    <p className="text-sm text-red-400 font-medium">{submissionError}</p>
   )}

   <div className="flex flex-col gap-3 flex-wrap pt-2 items-end justify-center">
    <div className="flex items-center justify-end gap-3 flex-nowrap">
     {showSkip && (
      <button
       type="button"
       onClick={onSkip}
       className="text-[1rem] text-[#C4C4C4] hover:text-white transition-colors whitespace-nowrap px-5"
      >
       {finalSkipLabel}
      </button>
     )}
     <button
      type="submit"
      disabled={isSubmitting || isUpdating || formik.isSubmitting}
      className="text-[1rem] register-button disabled:opacity-60 disabled:cursor-not-allowed !px-6 !py-2 whitespace-nowrap"
     >
      {isSubmitting || isUpdating || formik.isSubmitting
       ? "Saving..."
       : finalSubmitLabel}
     </button>
    </div>
   </div>
  </form>
 );
};

export default ProfileDetailsForm;
