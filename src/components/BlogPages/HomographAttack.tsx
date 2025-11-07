'use client';

import { useEffect } from "react";
import React from "react";

const ImpersonationScams: React.FC = () => {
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
              Homograph Attacks: Can you spot the fake link?
            </h1>
            <p className="text-base xs:text-sm max-w-xs font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              Why are they so dangerous?
            </p>
          </div>
        </header>

        {/* Overview */}
        <section className="mt-4 mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-8 sm:gap-16 w-full my-10">
            {/* Domain */}
            <div className="flex flex-col items-start">
              <h2 className="mt-10 text-xs sm:text-sm font-normal leading-tight text-neutral-500 dark:text-neutral-400 transition-colors">
                Domain
              </h2>
              <p className="text-2xl sm:text-3xl text-green-600 dark:text-green-500 transition-colors">
                Social Engineering
              </p>
            </div>
          </div>

          {/* Problem */}
          <div className="flex flex-col items-start">
            <h1 className="text-3xl sm:text-4xl text-neutral-900 dark:text-neutral-100 transition-colors mb-4">
              Types of Impersonation Scams
            </h1>

            <p className="mt-4 mb-10 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              Impersonation scams come in various forms, each designed to trick
              unsuspecting targets into divulging sensitive information or
              parting with their hard-earned money. Here are some common types:
            </p>

            {/* 1. Phishing Emails */}
            <h2 className="text-2xl sm:text-3xl text-green-600 dark:text-green-500 transition-colors mb-6">
              1. Phishing Emails
            </h2>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">
              What they look like:
            </h3>
            <p className="mt-4 mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              These emails appear to come from legitimate sources, such as banks,
              social media platforms, or government agencies, requesting personal
              information like passwords or financial details. They may contain links
              to websites or login portals that mimic the real source, however they
              are designed to fool unsuspecting victims. They may also have attachments
              that contain malware.
            </p>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">
              Information that they try to get:
            </h3>
            <p className="mt-4 mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              Cybercriminals may aim to steal login credentials, credit card numbers,
              or personal identification information. The links they attach in the email
              may take the victim to a webpage that infects their system with malware.
            </p>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">
              How to spot them:
            </h3>
            <p className="mt-2 mb-10 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              Phishing emails could contain spelling and grammatical errors.
              They could also have generic greetings, along with suspicious
              email addresses or links that have odd characters in them. They
              may contain artificial time constraints that evoke a sense of
              urgency or use fake social proof to give off the impression that
              “others” have participated and benefited.
            </p>

            {/* 2. CEO Fraud or Business Email Compromise (BEC) */}
            <h2 className="text-2xl sm:text-3xl text-green-600 dark:text-green-500 transition-colors mb-6">
              2. CEO Fraud or Business Email Compromise (BEC)
            </h2>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">
              What they look like:
            </h3>
            <p className="mt-2 mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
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

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">
              Information that they try to get:
            </h3>
            <p className="mt-2 mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              Cybercriminals may seek financial gains by convincing employees
              to transfer money or provide sensitive corporate data.
            </p>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">
              How to spot them:
            </h3>
            <p className="mt-2 mb-10 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              Look for subtle changes in email addresses or domain names,
              unusual requests for wire transfers or sensitive data, and
              inconsistent communication style. It may also be an email
              coming from a legitimate internal source… however a bad actor
              may have compromised the account.
            </p>

            {/* 3. Tech Support Scams */}
            <h2 className="text-2xl sm:text-3xl text-green-600 dark:text-green-500 transition-colors mb-6">
              3. Tech Support Scams
            </h2>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">
              What they look like:
            </h3>
            <p className="mt-2 mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              Impersonators pose as tech support agents from reputable companies
              and request access to your computer, claiming to fix non-existent
              problems. They may even be impersonating internal tech support at your
              work, claiming they need to fix problems on your workstation.
            </p>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">
              Information that they try to get:
            </h3>
            <p className="mt-2 mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              These impersonators may aim to install malware, steal
              personal data, or extort money for alleged technical services.
            </p>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">
              How to spot them:
            </h3>
            <p className="mt-2 mb-10 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              Be cautious of unsolicited calls or pop-up messages claiming technical
              issues on your device. Of course, there are legitimate system notifications
              we may get on our machines when problems do arise. However, illegitimate
              notifications or pop-ups typically pressure the user to call a number for
              “assistance.” They may also request the input of sensitive information.
              Remaining vigilant is the key here.
            </p>

            {/* 4. Social Media Impersonation */}
            <h2 className="text-2xl sm:text-3xl text-green-600 dark:text-green-500 transition-colors mb-6">
              4. Social Media Impersonation
            </h2>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">
              What they look like:
            </h3>
            <p className="mt-2 mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              Scammers mimic the profiles of friends or acquaintances to solicit
              personal information or engage in fraudulent activities. They may
              attempt to evoke an emotional response, claiming that they are under
              difficult circumstances or that they require your assistance.
            </p>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">
              Information that they try to get:
            </h3>
            <p className="mt-2 mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              Cybercriminals may attempt to gather personal data, gain
              access to accounts, or spread malware. They may attempt
              to gain monetary “assistance” from relatives of the person
              they are impersonating.
            </p>

            <h3 className="italic text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 transition-colors">
              How to spot them:
            </h3>
            <p className="mt-2 mb-10 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              Check for fake profiles with limited activity, few connections,
              and suspicious content. Be wary of unsolicited messages from
              followers requesting personal information, especially if you
              rarely interact with these individuals.
            </p>

            <h1 className="mt-16 text-3xl sm:text-4xl text-neutral-900 dark:text-neutral-100 transition-colors mb-4">
              How to Protect Yourself?
            </h1>

            <p className="mt-2 mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              Protecting yourself from impersonation scams is crucial in today’s interconnected world.
              Here are some practical tips to safeguard against these threats both in the workplace and everyday life:
            </p>

            <ol className="list-decimal pl-6 space-y-3 text-sm sm:text-base font-normal text-neutral-700 dark:text-neutral-300 transition-colors mb-10">
              <li>
                <strong>Verify the Source:</strong> Always verify the identity of the person or organization requesting sensitive information.
                Contact them through trusted channels to confirm the request’s legitimacy. Using a different channel than the one you were reached through may also be effective.
              </li>
              <li>
                <strong>Exercise Caution with Emails:</strong> Be cautious when receiving unsolicited emails, especially those requesting personal information or financial transactions.
                Double-check the sender’s address for spelling errors, strange characters, or unrelated domains. Scrutinize content for inconsistencies such as unofficial watermarks or mismatched signatures.
              </li>
              <li>
                <strong>Educate Yourself:</strong> Stay informed about the latest impersonation scams and tactics. Awareness is your most powerful defense.
              </li>
              <li>
                <strong>Use Strong Passwords:</strong> Create strong, unique passwords for your accounts and enable multi-factor authentication whenever possible for added security.
              </li>
              <li>
                <strong>Implement Security Software:</strong> Install reputable antivirus and anti-malware software on your devices and keep them updated regularly.
              </li>
              <li>
                <strong>Train Employees:</strong> In a corporate setting, provide cybersecurity training to help employees recognize and report impersonation attempts.
                Regular testing ensures awareness sticks and fosters a security-conscious culture.
              </li>
              <li>
                <strong>Report Suspicious Activity:</strong> If you suspect an impersonation scam, report it to the relevant authorities (e.g., FTC in the U.S.) or your local law enforcement.
                In organizations, immediately notify your security or IT team.
              </li>
            </ol>

            <h1 className="mt-16 text-3xl sm:text-4xl text-neutral-900 dark:text-neutral-100 transition-colors mb-4">
              The Takeaway
            </h1>

            <p className="mt-2 mb-6 text-sm sm:text-base font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              Impersonation scams are not merely nuisances; they pose significant
              risks to individuals and organizations alike. Ignoring or underestimating
              these threats can result in financial losses, reputational damage, and
              personal hardship. By understanding the various types of impersonation
              scams, learning to spot them, and implementing robust security measures,
              you can protect yourself and your loved ones from falling victim to these
              dangerous schemes. Always remember that vigilance and education are your
              best defenses against impersonation scams and taking them seriously is paramount
              in our digitally connected world.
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

export default ImpersonationScams;
