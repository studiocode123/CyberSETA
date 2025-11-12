'use client';

import { useEffect } from "react";
import React from "react";

const HomographAttack: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  return (
    <section className="relative min-h-screen px-6 sm:px-10 lg:px-16 pt-28 pb-16 bg-neutral-100 dark:bg-neutral-950 transition-colors text-neutral-900 dark:text-neutral-100">
      <div className="max-w-5xl w-full mx-auto">

        {/* Header */}
        <header className="mb-8 flex flex-col gap-2 sm:flex-row items-start sm:items-center justify-between">
          <div className="flex flex-col gap-2 w-full">
            <h1 className="inline-flex items-center gap-1 text-5xl sm:text-6xl text-neutral-900 dark:text-neutral-100">
              Homograph Attacks: When Letters Lie
            </h1>
            <p className="text-base sm:text-sm max-w-md font-normal leading-tight text-neutral-600 dark:text-neutral-400 transition-colors">
              How a single character can make a fake domain look perfectly real.
            </p>
          </div>
        </header>

        {/* Overview */}
        <section className="mt-4 mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-16 w-full my-10">
            <div className="flex flex-col items-start">
              <h2 className="mt-10 text-xs sm:text-sm font-normal text-neutral-500 dark:text-neutral-400 transition-colors">
                Domain
              </h2>
              <p className="text-2xl sm:text-3xl text-green-600 dark:text-green-500 transition-colors">
                Phishing & Social Engineering
              </p>
            </div>
          </div>

          {/* What Is a Homograph Attack */}
          <div className="flex flex-col items-start">
            <h1 className="text-3xl sm:text-4xl text-neutral-900 dark:text-neutral-100 mb-4">
              What Is a Homograph (IDN) Attack?
            </h1>
            <p className="mb-10 text-sm sm:text-base leading-tight text-neutral-600 dark:text-neutral-400">
              A <strong>Homograph Attack</strong> (also known as an <strong>IDN Attack</strong>) is a phishing technique that exploits the visual similarity 
              between characters from different writing systems — like Latin, Cyrillic, or Greek — to create <em>look-alike</em> domain names. 
              The attacker registers a malicious website that looks identical to a legitimate one, tricking users into entering sensitive information 
              or downloading malware.
            </p>

            {/* Example */}
            <h2 className="text-2xl sm:text-3xl text-green-600 dark:text-green-500 mb-6">
              The Trick: One Letter Apart
            </h2>
            <p className="mb-6 text-sm sm:text-base leading-tight text-neutral-600 dark:text-neutral-400">
              Consider the legitimate website <code>apple.com</code>.  
              Now look at this: <code>аpple.com</code> — looks identical, right?  
              The first “a” here isn’t Latin (<code>U+0061</code>) — it’s the Cyrillic “а” (<code>U+0430</code>).  
              This subtle switch makes the domain appear real to human eyes while pointing to a malicious destination.
            </p>

            {/* The Technical Layer */}
            <h2 className="text-2xl sm:text-3xl text-green-600 dark:text-green-500 mb-6">
              How Does It Work?
            </h2>
            <p className="mb-6 text-sm sm:text-base leading-tight text-neutral-600 dark:text-neutral-400">
              The Internet uses something called <strong>Punycode</strong> to support non-English domain names.  
              When browsers process characters from scripts like Cyrillic or Greek, they convert them into a format beginning with the prefix <code>xn--</code>.  
              For example, <code>аpple.com</code> (with a Cyrillic “а”) becomes <code>xn--pple-43d.com</code>.
            </p>

            <p className="mb-10 text-sm sm:text-base leading-tight text-neutral-600 dark:text-neutral-400">
              Attackers register such <code>xn--</code> domains, host phishing sites that mimic real ones, and rely on your trust in the brand to do the rest.  
              Some browsers display these domains normally, making the deception even harder to detect.
            </p>

            {/* Why It Works */}
            <h2 className="text-2xl sm:text-3xl text-green-600 dark:text-green-500 mb-6">
              Why It Works
            </h2>
            <ul className="list-disc pl-6 mb-10 space-y-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
              <li><strong>Visual similarity:</strong> Characters from different languages (like “а”, “ο”, or “е”) look nearly identical to Latin ones.</li>
              <li><strong>Browser rendering:</strong> Some browsers display the Unicode version instead of the punycode version, hiding the clue.</li>
              <li><strong>Human habit:</strong> Users don’t inspect URLs closely — a padlock icon or HTTPS symbol builds false confidence.</li>
            </ul>

            {/* Real-World Impact */}
            <h2 className="text-2xl sm:text-3xl text-green-600 dark:text-green-500 mb-6">
              Real-World Example
            </h2>
            <p className="mb-10 text-sm sm:text-base leading-tight text-neutral-600 dark:text-neutral-400">
              In one reported campaign, a fake domain like <code>аррӏе.com</code> was used to mimic Apple’s login page.  
              Victims entered their Apple ID credentials, unknowingly submitting them to the attacker’s server.  
              The site even redirected users back to the legitimate Apple website afterward — making the attack invisible.
            </p>

            {/* How to Stay Safe */}
            <h1 className="text-3xl sm:text-4xl text-neutral-900 dark:text-neutral-100 mb-4 mt-16">
              How to Protect Yourself
            </h1>

            <ol className="list-decimal pl-6 space-y-3 mb-10 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
              <li><strong>Hover before you click:</strong> Always preview a link’s full destination before visiting it.</li>
              <li><strong>Manually type URLs:</strong> Especially for banking, payments, or login pages.</li>
              <li><strong>Look for punycode:</strong> If a URL starts with <code>xn--</code>, proceed with extreme caution — it’s likely using encoded characters.</li>
              <li><strong>Bookmark trusted sites:</strong> Use your own saved links instead of search results or social media ads.</li>
              <li><strong>Update browsers regularly:</strong> Modern browsers include partial protection against IDN spoofing, but only when up-to-date.</li>
              <li><strong>Use password managers:</strong> They auto-fill only on legitimate domains — a great built-in safeguard.</li>
            </ol>

            {/* The Takeaway */}
            <h1 className="text-3xl sm:text-4xl text-neutral-900 dark:text-neutral-100 mb-4 mt-16">
              The Takeaway
            </h1>
            <p className="mb-6 text-sm sm:text-base leading-tight text-neutral-600 dark:text-neutral-400">
              Homograph attacks prove that not every threat hides behind code — some hide in plain sight.  
              Cybercriminals count on the fact that we see what we expect to see.  
              By slowing down, checking URLs, and recognizing the signs, you can stay a step ahead of the deception.  
              Remember: <strong>the smallest letter can cause the biggest breach.</strong>
            </p>
          </div>
        </section>

        {/* Footer */}
        <div className="w-full mt-24 font-mono text-center px-4 text-xs sm:text-base text-neutral-500 dark:text-neutral-400 font-medium tracking-tight">
          🔒&nbsp;
          <a
            href="https://securityheaders.com/?q=https://cyberseta.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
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

export default HomographAttack;
