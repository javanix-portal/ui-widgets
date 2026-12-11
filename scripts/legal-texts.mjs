// English text of the Privacy Policy and Terms of Use for the portal pages, rendered by render-legal-html.mjs.
// A template, not legal advice. Facts (operator, contact, what each app stores, third parties) come from the
// facts file: { appName, operatorName, operatorCountry, contactEmail, operatorAddress?, hostingProvider?, appData[],
// thirdParties[{name, purpose, when}], logRetentionDays?, updated }.

const logs = (f) =>
  f.logRetentionDays === undefined
    ? 'only as long as needed for this purpose: the log storage has a size limit and the oldest entries are overwritten first'
    : `for ${f.logRetentionDays} days`

const privacyEn = (f) => ({
  title: `Privacy Policy: ${f.appName}`,
  updatedLabel: 'Last updated',
  sections: [
    {
      heading: 'Who is responsible',
      paragraphs: [
        `${f.appName} is a personal, non-commercial project run by ${f.operatorName}${f.operatorAddress ? `, ${f.operatorAddress}` : ''} (${f.operatorCountry}). The operator decides why and how your data is processed (the "controller" under the GDPR).`,
        `Contact for anything about your data: ${f.contactEmail}.`,
      ],
    },
    {
      heading: 'What data is processed',
      items: [
        'Sign-in: you sign in through the portal identity service, which uses your GitHub account. It receives your GitHub numeric id, login name, display name and avatar link, and creates an internal account id. No password is stored.',
        ...f.appData.map((d) => `In ${f.appName}: ${d}.`),
        `Technical logs: the server logs requests (time, address, path, status, your internal id) to keep the service secure and working. They are kept ${logs(f)}.`,
      ],
    },
    {
      heading: 'Why and on what basis',
      items: [
        'To provide the service you asked for and to run your account: performance of the Terms of Use (GDPR Art. 6(1)(b)).',
        'To keep the service secure and to find faults: the operator’s legitimate interest (Art. 6(1)(f)).',
        'No consent is needed, because nothing is processed for advertising, profiling or analytics.',
      ],
    },
    {
      heading: 'Cookies and local storage',
      paragraphs: ['Only what the service needs to work, so there is no cookie banner:'],
      items: [
        '`SESSION` (cookie): keeps you signed in; HttpOnly, removed when the session ends or expires.',
        '`XSRF-TOKEN` (cookie): protects your requests from forgery.',
        'Local storage and the offline cache in your browser: your choices (sidebar, last opened item, filters, time zone) and, in offline-capable apps, a copy of your data and unsent changes. They stay on your device and are never used for tracking.',
        'There is no analytics, no advertising and no third-party tracker.',
      ],
    },
    {
      heading: 'Who else receives data',
      items: [
        'GitHub, Inc. (USA): you sign in with GitHub, so GitHub knows you signed in. Your profile picture is loaded directly from GitHub’s servers, so GitHub also sees your IP address when it is shown.',
        ...(f.hostingProvider
          ? [
              `${f.hostingProvider}: hosts the servers and acts as a processor; it does not use the data for its own purposes.`,
            ]
          : []),
        ...(f.thirdParties ?? []).map((t) => `${t.name}: ${t.purpose} ${t.when}`),
        'Nobody else. Data is not sold or shared for advertising.',
      ],
    },
    {
      heading: 'How long data is kept',
      paragraphs: [
        'Your data is kept while your account exists. When you delete the account, your data is deleted from the apps and from the identity service; backups are overwritten in their normal cycle. Logs expire as stated above.',
      ],
    },
    {
      heading: 'Your rights',
      paragraphs: [
        `You can ask for access, correction, deletion, restriction, a portable copy, and object to processing. Most of it you can do yourself in Settings: "Export my data" downloads a copy and "Delete account" removes your account in the whole portal: the data in all apps and the sign-in record. For anything else write to ${f.contactEmail}; the operator answers within one month.`,
        'You may complain to your data protection authority.',
      ],
    },
    {
      heading: 'International transfers and security',
      paragraphs: [
        'Data is stored on servers chosen by the operator. Transfers to GitHub in the USA follow GitHub’s own safeguards. Connections are encrypted; access to the database is limited to the services that need it.',
      ],
    },
    {
      heading: 'Children',
      paragraphs: ['The service is not meant for people under 16.'],
    },
    {
      heading: 'Changes',
      paragraphs: [
        'A change to this policy is published here with a new date. A substantial change is announced in the app.',
      ],
    },
  ],
})

const termsEn = (f) => ({
  title: `Terms of Use: ${f.appName}`,
  updatedLabel: 'Last updated',
  sections: [
    {
      heading: 'The service',
      paragraphs: [
        `${f.appName} is a free, personal, non-commercial project run by ${f.operatorName} (${f.operatorCountry}). By signing in you agree to these terms.`,
      ],
    },
    {
      heading: 'Your account',
      items: [
        'You sign in with your GitHub account through the portal identity service. Keep your GitHub account secure.',
        'You are responsible for what happens under your account.',
        'One person, one account. You must be at least 16 years old.',
      ],
    },
    {
      heading: 'Acceptable use',
      items: [
        'Do not break the law, attack or overload the service, or try to reach other people’s data.',
        'Do not store content you have no right to store.',
        'Automated bulk access needs the operator’s agreement.',
      ],
    },
    {
      heading: 'Your data',
      paragraphs: [
        'Your data stays yours. The operator uses it only to run the service, as described in the Privacy Policy. You can export it and delete your account at any time in Settings.',
      ],
    },
    {
      heading: 'No warranty',
      paragraphs: [
        'The service is provided "as is" and "as available". It is a hobby project: it can be slow, change, have faults or be unavailable, and there is no support commitment. Keep your own copy of anything important, for example with "Export my data".',
      ],
    },
    {
      heading: 'Liability',
      paragraphs: [
        'To the extent the law allows, the operator is not liable for lost data, lost profit or indirect damage. Nothing here limits a liability that cannot be limited by law (for example for intent or for injury to life or health).',
      ],
    },
    {
      heading: 'Ending',
      paragraphs: [
        'You can stop at any time by deleting your account. The operator may suspend an account that breaks these terms or stop the service; where reasonably possible, users get notice and time to export their data.',
      ],
    },
    {
      heading: 'Law and contact',
      paragraphs: [
        `These terms are governed by the law of ${f.operatorCountry}, without removing mandatory consumer protections of your country of residence. Contact: ${f.contactEmail}.`,
      ],
    },
    {
      heading: 'Changes',
      paragraphs: [
        'The terms can change. The new version is published here with a new date; using the service after that means you accept it.',
      ],
    },
  ],
})

export { privacyEn as privacy, termsEn as terms }
