"use client";

import { useEffect, useState } from "react";
import { useUtmParams } from "@/context/UtmContext";
import { useOtpVerification } from "@/hooks/useOtpVerification";
import { LEAD_BASE, SUBMIT_ERROR, saveLead, utmLeadFields } from "@/lib/api/leads";
import { ClassOptions, CountryCodeOptions, FormLoadingOverlay, StateOptions } from "@/components/forms/FormFields";

const inputClass = "focus:outline-hidden w-full bg-[#F4F4F4] border-b-2 border-[#FF607E] text-[#4B4B4B]";
const blackButton =
  "min-w-[140px] w-full md:w-[40%] bg-black flex items-center justify-center md:px-4 h-10 font-bold text-[#FFFFFF] cursor-pointer";

/** "Admissions Open" enquiry form used in the navbar popup and the admission-open landing page. */
export default function EnquiryPopupForm({ formPopup }) {
  const utmParams = useUtmParams();
  const otp = useOtpVerification({
    smsMessage: "Hello, ##OTP## is your One Time Password(OTP) forTulas This OTP is valid till 3mins Tulas.",
  });
  const [form, setForm] = useState({ FirstName: "", Email: "", Course: "", State: "" });
  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  // Lock page scroll while the popup / OTP step is open.
  useEffect(() => {
    document.body.style.overflow = otp.isOtpSent || formPopup ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [otp.isOtpSent, formPopup]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otp.verified) return alert("Please Verify your Mobile Number");
    otp.setLoading(true);
    try {
      await saveLead({
        ...LEAD_BASE,
        ...form,
        MobileNumber: otp.mobileNumber,
        ...utmLeadFields(utmParams, { organicSource: 116, campaign: "Enquire Now" }),
      });
      window.location.href = `/boarding-school/admission-open/thank-you${utmParams}`;
    } catch {
      otp.setLoading(false);
      alert(SUBMIT_ERROR);
    }
  };

  return (
    <>
      <form
        style={{ fontFamily: "TT Chocolates", fontWeight: "500" }}
        onSubmit={handleSubmit}
        className="w-full h-fit px-4 md:px-6 py-6 flex flex-col justify-center items-center"
      >
        <h3 className="font-[TTChocolatesBold] mb-2 [text-shadow:0px_0.347px_3.468px_rgba(0,0,0,0.40)] leading-none w-fit text-[#1C1C1C] text-[clamp(10px,7vw,55px)] md:text-[clamp(10px,1.8vw,55px)] text-center border-b border-[#B90124]">
          ADMISSIONS <span className="text-[#B90124]">OPEN 2027 - 28</span>
        </h3>
        <h3 className="font-[TTChocolatesBold] mb-2 [text-shadow:0px_0.347px_3.468px_rgba(0,0,0,0.40)] leading-none w-fit text-[#1C1C1C] text-[clamp(10px,6vw,55px)] md:text-[clamp(10px,1.5vw,55px)] text-center border-b border-[#B90124]">
          Class <span className="text-[#B90124]">IV - XII</span>
        </h3>
        <div className="flex flex-col w-full items-center justify-center gap-2 pt-5">
          <input
            type="text"
            required
            value={form.FirstName}
            onChange={(e) => update("FirstName", e.target.value)}
            placeholder="Enter your Full Name...."
            className={`py-2 px-4 ${inputClass}`}
          />
          <input
            type="Email"
            placeholder="Enter Email Id (Optional)"
            value={form.Email}
            onChange={(e) => update("Email", e.target.value)}
            className={`py-2 px-4 ${inputClass}`}
          />
        </div>

        <div className="w-full flex flex-col md:flex-row gap-2 mt-2">
          <div className="flex w-full">
            <select
              value={otp.countryCode}
              disabled={otp.verified}
              onChange={(e) => otp.setCountryCode(e.target.value)}
              className="w-14 h-[42px] text-center focus:outline-hidden bg-[#F4F4F4] border-b-2 border-[#FF607E] text-[#4B4B4B]"
            >
              <CountryCodeOptions />
            </select>
            <input
              type="tel"
              required
              disabled={otp.verified}
              value={otp.phoneNumber}
              maxLength={10}
              onChange={(e) => otp.setPhoneNumber(e.target.value)}
              placeholder="Enter your Mobile No...."
              className={`py-2 ${inputClass} disabled:opacity-100 disabled:cursor-not-allowed`}
            />
          </div>
          <button
            type="button"
            disabled={!otp.canSendOtp}
            onClick={otp.sendOtp}
            className={`${blackButton} disabled:opacity-100 disabled:cursor-not-allowed`}
          >
            {otp.verified ? "Verified" : "Send OTP"}
          </button>
        </div>
        {!otp.verified && (
          <div className="w-full flex flex-col md:flex-row gap-2 mt-2">
            <input
              type="text"
              value={otp.otp}
              onChange={(e) => otp.setOtp(e.target.value)}
              placeholder="Enter OTP"
              className={`py-2 px-5 ${inputClass}`}
            />
            <div className="w-full md:w-fit flex gap-3">
              <button type="button" onClick={otp.verifyOtp} className={blackButton}>
                Verify OTP
              </button>
              {otp.isOtpSent && (
                <button type="button" onClick={otp.resendOtp} className={blackButton}>
                  Resend OTP
                </button>
              )}
            </div>
          </div>
        )}

        <div className="flex w-full flex-col gap-2 mt-2">
          <select
            required
            value={form.Course}
            onChange={(e) => update("Course", Number(e.target.value))}
            className="w-full h-10 px-4 focus:outline-hidden bg-[#F4F4F4] border-b-2 border-[#FF607E] text-[#4B4B4B]"
          >
            <ClassOptions />
          </select>
        </div>

        <div className="flex w-full flex-col gap-2 mt-2">
          <select
            value={form.State}
            onChange={(e) => update("State", Number(e.target.value))}
            required
            className="w-full classic px-5 h-10 focus:outline-hidden bg-[#F4F4F4] border-b-2 border-[#FF607E] text-[#4B4B4B]"
          >
            <StateOptions />
          </select>
        </div>
        <div className="flex items-center justify-center gap-4 mt-4 md:mt-2">
          <input id="consent1" type="checkbox" name="consent1" className="" value="no" required />
          <label htmlFor="consent1" className="flex text-[#4B4B4B] items-center cursor-pointer text-[13px]">
            I Agree to receive information regarding my submitted application by signing up on Tulas International
            School, Dehradun
          </label>
        </div>
        <button
          type="submit"
          className={`w-full bg-[#B90124] text-xl text-[#FFFFFF] cursor-pointer py-2 font-semibold mt-4 md:mt-2 shadow-[0px_3.409px_11.847px_0px_rgba(0,0,0,0.25)]`}
        >
          ENQUIRE FOR ADMISSIONS
        </button>
      </form>
      {otp.loading && <FormLoadingOverlay />}
    </>
  );
}
