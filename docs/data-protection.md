# Data protection record (draft for Hamza to approve)

Checked 1 January 2027 against ICO guidance and what the website actually does. This is not legal advice.

## Where personal information goes
| Data | Route | Stored where |
| --- | --- | --- |
| Enquiry form | `/api/contact` on Vercel, then Formspree | Formspree dashboard and the Gmail inbox |
| IP address (rate limit) | Server memory only | Not written to disk by our code |
| Request logs | Vercel | Vercel, for the period set by the plan |
| Email, phone, WhatsApp | Direct to Hamza | Gmail, phone, WhatsApp |

## Decisions needing your approval
Nothing below is decided. Fill in each one.

| Decision | Your answer |
| --- | --- |
| How long to keep an enquiry that goes nowhere (the policy currently says "as long as needed to reply, quote and follow up") | |
| How long to keep client, contract and invoice records (check HMRC rules with an accountant) | |
| How long to keep privacy requests and complaints | |
| How often you will review and delete old enquiries (put it in your calendar) | |
| Legal status: sole trader or limited company. If a company, add its name, number and registered office to the site | |
| A postal address for the Privacy Policy, if you are willing or required to publish one | |
| ICO data protection fee: run the ICO self-assessment (https://ico.org.uk/for-organisations/data-protection-fee/). Sole traders using personal information must pay unless exempt. Add the registration number if you have one | |
| A separate business email instead of a free Gmail account | |

## Provider checks before publishing
- Formspree: accept or download its data processing agreement, confirm the safeguard used for UK to US transfers, and check how long it keeps submissions. Delete old submissions there as well as in Gmail.
- Vercel: confirm the data processing terms for your plan.
- Google: a free Gmail account does not come with business data processing terms. Consider Google Workspace.
- Spline and unpkg: check you are content to use them, or host the 3D files yourself.
- Instagram feed: if `INSTAGRAM_ACCESS_TOKEN` is ever set, visitors' browsers load pictures from Instagram. Add it to the Privacy and Cookie pages first.

## Retention routine (once periods are approved)
1. On the review date, delete enquiries older than the approved period from Formspree, Gmail (and its bin) and WhatsApp.
2. Keep client records for the approved period, then delete them.
3. Note the date of each review here.

## Requests and complaints
1. Note the date received.
2. Acknowledge a data protection complaint within 30 days (required from 19 June 2026).
3. Check the person's identity if unsure, then look into it without undue delay.
4. Reply to rights requests normally within one month.
5. Tell them the outcome and that they can complain to the ICO.

## Cookies and similar technologies
No banner is used because the site itself stores nothing. Before adding analytics, adverts, social widgets, video embeds or chat, check the ICO's guidance on storage and access technologies: some now have exceptions under the Data (Use and Access) Act 2025, some still need consent with "reject" as easy as "accept".

## Get a professional review
Ask a solicitor or data protection adviser to check the Privacy Policy, lawful bases, international transfers and retention periods.
