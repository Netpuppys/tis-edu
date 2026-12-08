import axios from "axios";
import { useCallback } from "react";

const apiBaseURL = process.env.NEXT_PUBLIC_API_URL || "";

export const client = axios.create({
  baseURL: apiBaseURL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

export function useApiCall() {
  const callApi = useCallback(
    async (method, url, body, headers, timeoutMs) => {
      try {
        // Let axios/browser derive the multipart boundary for file uploads
        // instead of forcing a JSON content type.
        const isFormData =
          typeof FormData !== "undefined" && body instanceof FormData;

        const defaultHeaders = {
          "Content-Type": isFormData ? null : "application/json",
          ...(headers ?? {}),
        };
        const config = {
          method,
          url,
          headers: defaultHeaders,
          ...(body != null ? { data: body } : {}),
          timeout: timeoutMs,
        };

        console.log(`[callApi] -> ${method} ${client.defaults.baseURL ?? ""}${url}`);
        const response = await client.request(config);
        console.log(`[callApi] <- ${method} ${url} status=${response.status}`);
        return { data: response.data, status: response.status };
      } catch (err) {
        const error = err;
        const finedStructure = error.response?.data;

        console.error(
          `[callApi] x ${method} ${url} failed: code=${error.code} status=${error.response?.status} message=${error.message}`,
        );

        if (!error.response) {
          const errorMessage =
            error.code === "ERR_NETWORK"
              ? "Network error. Please check your connection and try again."
              : error.message || "An error occurred. Please try again.";
          console.error(errorMessage);
        }

        let formError;
        const desc = finedStructure?.errors;
        if (typeof desc === "string") {
          try {
            formError = JSON.parse(desc);
          } catch {}
        } else if (typeof desc === "object" && desc !== null) {
          formError = desc;
        }

        const canceledError =
          error.code === "ERR_CANCELED" ||
          error.message?.toLowerCase().includes("canceled") ||
          error.message?.toLowerCase().includes("cancelled");
        const timeoutError =
          error.code === "ECONNABORTED" ||
          error.message?.toLowerCase().includes("timeout");

        if (canceledError || timeoutError) {
          return {
            formError: formError || undefined,
            error: {
              ...(finedStructure || {}),
              message: "Request timed out. Please try again.",
            },
            status: error.response?.status ?? 408,
          };
        }

        return {
          formError: formError || undefined,
          error: finedStructure,
          status: error.response?.status,
        };
      }
    },
    [],
  );

  return { callApi };
}
