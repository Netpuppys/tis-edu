import React from "react";
import Header from "@/components/common/PageHeader";
import { POLICY_HEADING, POLICY_BOX, POLICY_TEXT } from "@/components/common/policyStyles";
import Image from "@/components/common/Image";
export default function DisclaimerClient() {
  return (
    <>
      {/* <Header
        title={"Privacy Policy"}
        subtitle={"Take a look at our Privacy Policy for more information!"}
        headerImg={HeaderFAQImg}
        headerImgMobile={HeaderFAQImg}
      /> */}
      <h1 className={`${POLICY_HEADING} mt-20`}>
        Disclaimer
      </h1>
      <div className={POLICY_BOX}>
              <h1 className={POLICY_HEADING}>
        Website {" "}
        <span>
          Usage Policy
          <Image src="/common/doodles/line-img.webp" alt="" />
        </span>
      </h1>
        <div className={POLICY_TEXT}>
          <span> This disclaimer governs the use of the official website of Tulas International School.</span>
          <br />
          <br />
          While the School endeavors to ensure that all information published on this website is accurate, current, and complete, Tulas International School makes no representations or warranties, express or implied, regarding the absolute accuracy, reliability, suitability, or availability of the information, services, or related graphics contained on the website for any purpose. Information may be updated, modified, or removed without prior notice.
          <br />
          <br />
          <br />
          The content provided on this website is intended for general informational purposes only and should not be considered as a substitute for official communication, admission letters, fee circulars, policy documents, or regulatory notifications issued by the School. Tulas International School shall not be held liable for any loss or damage, including but not limited to indirect or consequential loss, arising out of or in connection with the use of this website or reliance on the information provided herein.

          <br />
          <br />
          The website may contain links to third-party websites for convenience and reference. Such external sites are not under the control or supervision of Tulas International School, and the School is not responsible for the content, accuracy, or reliability of any information on those websites.
          <br />
          <br />
         The School reserves the right to revise policies, programs, fee structures, academic details, and other information at any time without prior notice.
          <br />
          <br />
          
        </div>{" "}
      </div>
    </>
  );
}
