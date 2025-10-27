'use client';

import { useEffect } from "react";
import React from "react";

const PhishingEmailAnatomy: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  return (
    <section className="relative min-h-screen px-6 sm:px-10 lg:px-16 pt-28 pb-16 bg-neutral-100 dark:bg-neutral-950 transition-colors text-neutral-900 dark:text-neutral-100">
      <div className="max-w-5xl w-full mx-auto">

        {/* Project Header */}
        <header className="mb-8 flex flex-col gap-2 sm:flex-row items-start sm:items-center justify-between text-left sm:text-inherit">
          
          <div className="flex flex-col gap-2 xs:flex-row xs:items-center xs:justify-between w-full">
            <h1 className="inline-flex items-center gap-1 group text-5xl sm:text-6xl text-neutral-900 dark:text-neutral-100">
                Impersonation Scams
            </h1>
            <p className="text-base xs:text-sm max-w-xs font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              Why are they so dangerous?
            </p>
          </div>
        </header>

{/*        {/* Images: stack on mobile, side-by-side on sm+
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8 w-full max-w-5xl">
          <div className="flex-[2.5] w-full sm:w-auto mb-2 sm:mb-0">
            <picture>
              <source srcSet="/ascent/asc.avif" type="image/avif" />
              <img
                src="/ascent/asc.png"
                alt="Ascent Main"
                className="w-full h-auto object-contain rounded"
                loading="lazy"
                width={1200}
                height={900}
              />
            </picture>
          </div>
          <div className="flex-[1] w-full sm:w-auto flex sm:items-center">
            <picture>
              <source srcSet="/ascent/asce.avif" type="image/avif" />
              <img
                src="/ascent/asce.png"
                alt="Ascent Secondary"
                className="w-full h-auto max-w-[160px] mx-auto sm:max-w-full object-contain rounded"
                loading="lazy"
                width={160}
                height={160}
              />
            </picture>
          </div>
        </div>
        */}

        {/* Overview */}
        <section className="mt-4 mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-8 sm:gap-16 w-full">
            {/* Domain */}
            <div className="mb-10 flex flex-col items-start">
              <h2 className="text-xs sm:text-sm font-normal leading-tight text-neutral-500 dark:text-neutral-400 transition-colors">
                Domain
              </h2>
              <p className="text-2xl sm:text-3xl text-green-600 dark:text-green-500 transition-colors">
                Social Engineering
              </p>
            </div>
          </div>
          {/* Problem */}
          <div className="flex flex-col items-start">
            <h1 className="text-3xl sm:text-4xl text-neutral-900 dark:text-neutral-100 transition-colors">Types of Impersonation Scams</h1>
            <p className="mb-10 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors mt-2">
              Impersonation scams come in various forms, each designed to trick 
              unsuspecting targets into divulging sensitive information or 
              parting with their hard-earned money. Here are some common types:
            </p>
            {/* 1. Phishing Emails */}
            <h2 className="mb-6 text-2xl sm:text-3xl text-green-600 dark:text-green-500 transition-colors">1. Phishing Emails</h2>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">What they look like:</h3>
            <p className="mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors mt-2">
              These emails appear to come from legitimate sources, such as banks, 
              social media platforms, or government agencies, requesting personal 
              information like passwords or financial details. They may contain links 
              to websites or login portals that mimic the real source, however they 
              are designed to fool unsuspecting victims. They may also have attachments 
              that contain malware.
            </p>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">Information that they try to get:</h3>
            <p className="mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors mt-2">
              Cybercriminals may aim to steal login credentials, credit card numbers, 
              or personal identification information. The links they attach in the email 
              may take the victim to a webpage that infects their system with malware.
            </p>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">How to spot them:</h3>
            <p className="mb-10 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors mt-2">
              Phishing emails could contain spelling and grammatical errors. 
              They could also have generic greetings, along with suspicious 
              email addresses or links that have odd characters in them. They 
              may contain artificial time constraints that evoke a sense of 
              urgency or use fake social proof to give off the impression that 
              “others” have participated and benefited.
            </p>


            {/* 2. CEO Fraud or Business Email Compromise (BEC) */}
            <h2 className="mb-6 text-2xl sm:text-3xl text-green-600 dark:text-green-500 transition-colors">2. CEO Fraud or Business Email Compromise (BEC)</h2>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">What they look like:</h3>
            <p className="mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors mt-2">
              Scammers impersonate high-ranking executives within a 
              company to trick employees into making financial 
              transactions or revealing confidential information. 
              These emails can present a fake sense of authority 
              that can very easily pressure an individual to take 
              actions they normally wouldn’t. In some cases, an actual 
              high-ranking employee’s account may have been compromised 
              already. An attacker could then use the account to make 
              out-of-the-ordinary requests from other staff members.
            </p>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">Information that they try to get:</h3>
            <p className="mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors mt-2">
              Cybercriminals may seek financial gains by convincing employees 
              to transfer money or provide sensitive corporate data.
            </p>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">How to spot them:</h3>
            <p className="mb-10 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors mt-2">
              Look for subtle changes in email addresses or domain names, 
              unusual requests for wire transfers or sensitive data, and 
              inconsistent communication style. It may also be an email 
              coming from a legitimate internal source…however a bad actor 
              may have compromised the account.
            </p>


            {/* 3. Tech Support Scams */}
            <h2 className="mb-6 text-2xl sm:text-3xl text-green-600 dark:text-green-500 transition-colors">3. Tech Support Scams</h2>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">What they look like:</h3>
            <p className="mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors mt-2">
              Impersonators pose as tech support agents from reputable companies 
              and request access to your computer, claiming to fix non-existent 
              problems. They may even be impersonating internal tech support at your 
              work, claiming they need to fix problems on your workstation.
            </p>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">Information that they try to get:</h3>
            <p className="mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors mt-2">
              These impersonators may aim to install malware, steal 
              personal data, or extort money for alleged technical services.
            </p>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">How to spot them:</h3>
            <p className="mb-10 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors mt-2">
              Be cautious of unsolicited calls or pop-up messages claiming technical 
              issues on your device. Of course, there are legitimate system notifications 
              we may get on our machines when problems do arise. However, illegitimate 
              notifications or pop-ups typically pressure the user to call a number for 
              “assistance.” They may also request the input of sensitive information. 
              Remaining vigilant is the key here.
            </p>


            {/* 4. Social Media Impersonation */}
            <h2 className="mb-6 text-2xl sm:text-3xl text-green-600 dark:text-green-500 transition-colors">4. Social Media Impersonation</h2>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">What they look like:</h3>
            <p className="mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors mt-2">
              Scammers mimic the profiles of friends or acquaintances to solicit 
              personal information or engage in fraudulent activities. They may 
              attempt to evoke an emotional response, claiming that they are under 
              difficult circumstances or that they require your assistance.
            </p>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">Information that they try to get:</h3>
            <p className="mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors mt-2">
              Cybercriminals may attempt to gather personal data, gain 
              access to accounts, or spread malware. They may attempt 
              to gain monetary “assistance” from relatives of the person 
              they are impersonating.
            </p>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">How to spot them:</h3>
            <p className="mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors mt-2">
              Check for fake profiles with limited activity, few connections, 
              and suspicious content. Be wary of unsolicited messages from 
              followers requesting personal information, especially if you 
              rarely interact with these individuals.
            </p>
            
          </div>
        </section>

        {/* 🔐 Glorified Secure Footer */}
        <div className="w-full mt-24 font-mono text-center px-4 text-xs sm:text-base text-neutral-500 dark:text-neutral-400 font-medium tracking-tight">
          🔒&nbsp;
          <a
            href="https://securityheaders.com/?q=https://www.neelshha.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Security Headers verification report"
            className="underline underline-offset-4 hover:text-green-600 dark:hover:text-green-600 transition-colors"
          >
            A+ Security Verified
          </a>
          &nbsp;·&nbsp;CyberSETA&nbsp;·&nbsp;© 2025
        </div>
      </div>
    </section>
  );
};

export default PhishingEmailAnatomy;
