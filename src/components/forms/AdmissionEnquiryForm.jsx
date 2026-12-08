"use client";

import { useState } from "react";
import { IoCall, IoLocation, IoMail } from "react-icons/io5";
import { TbDeviceLandlinePhone } from "react-icons/tb";
import Image from "@/components/common/Image";
import { useMobile } from "@/context/MobileContext";
import { useUtmParams } from "@/context/UtmContext";
import { useOtpVerification } from "@/hooks/useOtpVerification";
import { LEAD_BASE, SUBMIT_ERROR, saveLead, utmLeadFields } from "@/lib/api/leads";
import { CONTACT } from "@/lib/config";
import { ClassOptions, CountryCodeOptions, FormLoadingOverlay, StateOptions } from "@/components/forms/FormFields";

const fieldClass = "focus:outline-hidden w-full rounded-md bg-[#BEE2E4] text-[#2D2D2D]";
const blackButton =
  "min-w-[140px] w-full md:w-[40%] bg-black rounded-md flex items-center justify-center md:px-4 h-10 font-bold text-[#FFFFFF] cursor-pointer disabled:opacity-100 disabled:cursor-not-allowed";
const contactRow = "flex text-sm text-black items-center justify-start mt-4 gap-4";
const contactIcon = "min-w-[20px] h-[20px]";
const [LANDLINE_1, LANDLINE_2] = CONTACT.landlines;

/** "Contact Us / Enquire Now" card used on the home page, admission procedure and contact page. */
export default function AdmissionEnquiryForm() {
  const utmParams = useUtmParams();
  const { isMobile } = useMobile();
  const otp = useOtpVerification({
    smsMessage: "Hello, ##OTP## is your One Time Password(OTP) for TIS This OTP is valid till 3mins.",
  });
  const [form, setForm] = useState({ FirstName: "", Email: "", Course: "", State: "" });
  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otp.verified) return alert("Please Verify your Mobile Number");
    otp.setLoading(true);
    try {
      await saveLead({
        ...LEAD_BASE,
        ...form,
        MobileNumber: otp.mobileNumber,
        ...utmLeadFields(utmParams, { organicSource: 78, campaign: "Home Page Form" }),
      });
      window.location.href = `/boarding-school/admission-open/thank-you${utmParams}`;
    } catch {
      otp.setLoading(false);
      alert(SUBMIT_ERROR);
    }
  };

  return (
    <>
      <div className="h-fit w-full py- md:bg-transparent px-4 py-4 relative md:absolute md:-translate-y-1/2 z-50">
        <div
          style={{ fontFamily: "TT Chocolates" }}
          className="flex pointer-events-auto bg-[#90CCD0] shadow-2xl shadow-black w-full  max-w-[1200px] rounded-3xl mx-auto z-30"
        >
          {!isMobile && (
            <div className="bg-white flex flex-col justify-between rounded-3xl px-7 py-7 pb-4 w-[50%] max-w-[410px]">
              <div className="w-full h-fit flex flex-col">
                <h3 className="text-[clamp(10px,4.5vw,30px)] md:text-[clamp(10px,1.3vw,45px)] leading-tight font-[TTChocolatesBold] text-black">
                  Contact Us.
                </h3>
                <a href={`tel:${CONTACT.admissionPhone}`} className={contactRow}>
                  <IoCall color="#007A83" className={contactIcon} />
                  Admission Helpline No. +91-98379 83791
                </a>
                <a href={`mailto:${CONTACT.email}`} className={contactRow}>
                  <IoMail color="#007A83" className={contactIcon} />
                  {CONTACT.email}
                </a>
                <a href="https://maps.app.goo.gl/maBF8syXueQkw31E6" target="_blank" className={contactRow}>
                  <IoLocation color="#007A83" className={contactIcon} />
                  Tulas International School Dhoolkot, P.O – Selaqui, Chakrata Road, Dehradun-248011 (Uttarakhand)
                </a>
                <p className={contactRow}>
                  <TbDeviceLandlinePhone color="#007A83" className={contactIcon} />
                  <span>
                    <a href={`tel:${LANDLINE_1}`}>Landline No. {LANDLINE_1}</a>
                    {", "}
                    <a href={`tel:${LANDLINE_2}`}>{LANDLINE_2}</a>
                  </span>
                </p>
              </div>
              <div className="w-full flex justify-end">
                <Image src="/common/logos/school-logo.webp" alt="" className="mt-4 max-w-[114px]" />
              </div>
            </div>
          )}
          <form
            style={{ fontFamily: "TT Chocolates" }}
            onSubmit={handleSubmit}
            className="w-full px-4 md:px-10 py-6 flex flex-col justify-center items-center"
          >
            <h3 className="font-[TTChocolatesBold] w-fit text-[#1C1C1C] text-[clamp(10px,5vw,55px)] md:text-[clamp(10px,1.5vw,55px)] text-center border-b-2 border-[#1C1C1C]">
              Enquire Now!
            </h3>
            <div className="flex flex-col md:flex-row w-full items-center justify-center gap-3 pt-5">
              <input
                type="text"
                required
                value={form.FirstName}
                onChange={(e) => update("FirstName", e.target.value)}
                placeholder="Enter your Full Name...."
                className={`py-2 px-4 ${fieldClass}`}
              />
              <input
                type="Email"
                placeholder="Enter Email Id (Optional)"
                value={form.Email}
                onChange={(e) => update("Email", e.target.value)}
                className={`py-2 px-4 ${fieldClass}`}
              />
            </div>
            <div className="flex flex-col md:flex-row w-full items-center justify-center gap-3 mt-3">
              <div className="w-full flex flex-col md:flex-row gap-3">
                <div className="flex gap-3 w-full">
                  <select
                    value={otp.countryCode}
                    disabled={otp.verified}
                    onChange={(e) => otp.setCountryCode(e.target.value)}
                    className="w-20 h-10 px-2 text-center focus:outline-hidden rounded-md bg-[#BEE2E4] text-[#2D2D2D]"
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
                    className={`py-2 px-4 ${fieldClass} disabled:opacity-100 disabled:cursor-not-allowed`}
                  />
                </div>
                <button type="button" disabled={!otp.canSendOtp} onClick={otp.sendOtp} className={blackButton}>
                  {otp.verified ? "Verified" : "Send OTP"}
                </button>
              </div>
            </div>
            {!otp.verified && (
              <div className="w-full flex flex-col md:flex-row gap-3 mt-3">
                <div className="w-full flex flex-col md:flex-row gap-3 ">
                  <input
                    type="text"
                    value={otp.otp}
                    onChange={(e) => otp.setOtp(e.target.value)}
                    disabled={otp.verified}
                    placeholder="Enter OTP"
                    className={`py-2 px-4 ${fieldClass} disabled:opacity-100 disabled:cursor-not-allowed`}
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
              </div>
            )}

            <div className="flex w-full flex-col md:flex-row gap-3 mt-3">
              <select
                required
                value={form.Course}
                onChange={(e) => update("Course", Number(e.target.value))}
                className="w-full md:w-1/2 h-10 px-4 focus:outline-hidden rounded-md bg-[#BEE2E4] text-[#2D2D2D]"
              >
                <ClassOptions />
              </select>
              <select
                value={form.State}
                onChange={(e) => update("State", Number(e.target.value))}
                required
                className="w-full md:w-1/2 classic px-5 h-10 border-none focus:outline-hidden rounded-md bg-[#BEE2E4] text-[#2D2D2D]"
              >
                <StateOptions />
              </select>
            </div>
            <div className="flex items-center justify-center gap-4 mt-6 md:mt-3">
              <input id="consent1" type="checkbox" name="consent1" className="" value="no" required />
              <label
                htmlFor="consent1"
                className="flex text-[#2D2D2D] items-center cursor-pointer text-sm md:text-base"
              >
                I Agree to receive information regarding my submitted application by signing up on Tulas International
                School, Dehradun
              </label>
            </div>
            <button
              type="submit"
              className={`w-full min-w-[250px] md:w-[30%] mx-auto bg-black text-xl text-[#FFFFFF] cursor-pointer py-2 rounded-md disabled:opacity-100 disabled:cursor-not-allowed font-semibold mt-6 md:mt-3 shadow-[0px_3.409px_11.847px_0px_rgba(0,0,0,0.25)]`}
            >
              Enquire Now
            </button>
          </form>
        </div>
      </div>
      {otp.loading && <FormLoadingOverlay />}
    </>
  );
}
