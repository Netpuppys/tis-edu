"use client";

import { getCountries, getCountryCallingCode } from "react-phone-number-input/input";
import { ThreeDots } from "react-loader-spinner";
import { CLASS_OPTIONS, STATES_SORTED } from "@/lib/data/leadForm";

const OTHER_COUNTRIES = getCountries().filter((country) => country !== "IN");

/** <option>s for the country calling-code select (India first). */
export function CountryCodeOptions() {
  return (
    <>
      <option value="91">{`+${getCountryCallingCode("IN")}`}</option>
      {OTHER_COUNTRIES.map((country) => (
        <option key={country} value={getCountryCallingCode(country)}>
          {`(+${getCountryCallingCode(country)})`}
        </option>
      ))}
    </>
  );
}

export function ClassOptions() {
  return (
    <>
      <option value="">Select Class</option>
      {CLASS_OPTIONS.map((c) => (
        <option key={c.value} value={c.value}>
          {c.label}
        </option>
      ))}
    </>
  );
}

export function StateOptions({ placeholder = "Select State" }) {
  return (
    <>
      <option value="">{placeholder}</option>
      {STATES_SORTED.map((s) => (
        <option key={s.id} value={s.id}>
          {s.name}
        </option>
      ))}
    </>
  );
}

/** Full-screen spinner shown while an OTP / lead request is in flight. */
export function FormLoadingOverlay() {
  return (
    <div className="fixed w-screen h-screen bg-black/50 backdrop-blur-xs top-0 left-0 z-9999999 flex justify-center items-center">
      <div className="">
        <ThreeDots color="#FFF" />
      </div>
    </div>
  );
}
