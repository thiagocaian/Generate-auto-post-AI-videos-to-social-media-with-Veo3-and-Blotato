import { TRUST } from '@/lib/trust-config'

/*
 * Client documents an admin can prepare from an audit request. Nothing here sends
 * anything. Unknown details stay in [square brackets] so they are never invented.
 * Keep the promises in step with the public website-security page.
 */
export type TemplateId = 'reply' | 'authorisation' | 'report'

export type TemplateLead = {
  name: string
  businessName: string
  website: string | null
  responseProcess: string | null
}

export const CLIENT_TEMPLATES: ReadonlyArray<{ id: TemplateId; label: string; hint: string }> = [
  { id: 'reply', label: 'Reply', hint: 'First answer to the request. Copy it into your email.' },
  { id: 'authorisation', label: 'Authorisation', hint: 'The client signs this before any check starts.' },
  { id: 'report', label: 'Report', hint: 'Fill in after a person has reviewed the results.' },
]

const isAutomation = (lead: TemplateLead) => /^\[Free Automation Assessment\]/.test(lead.responseProcess ?? '')
const firstName = (name: string) => name.trim().split(/\s+/)[0] || '[client name]'

function reply(lead: TemplateLead) {
  const sign = `Kind regards,\n[your name]\nCytron\n${TRUST.phone}`
  if (isAutomation(lead)) {
    return `Subject: Your Free Automation Assessment request

Hi ${firstName(lead.name)},

Thanks for contacting Cytron about ${lead.businessName}. I have read your request and would like to understand the task a little better.

The assessment is free and there is no obligation. Would one of these times suit you for a short call?

- [day and time]
- [day and time]

${sign}`
  }
  return `Subject: Your website security check request

Hi ${firstName(lead.name)},

Thanks for contacting Cytron about ${lead.website || '[website address]'}. I have read your request.

The next step is a free call, with no obligation. We will talk about what worries you and what we would check. After that, I will send you a fixed price in writing.

Nothing is checked until you confirm in writing that the website is yours and that we can start. Please don't send any passwords. We don't need them.

Would one of these times suit you?

- [day and time]
- [day and time]

${sign}`
}

function authorisation(lead: TemplateLead) {
  return `# Website security check: written authorisation

## Client
Business: ${lead.businessName}
ABN: [client ABN]
Authorised person: ${lead.name}
Position: [owner, director or manager]

## Website covered
${lead.website || '[website address]'}
Other addresses included: [none, or list them]

## Dates
The check may run from [start date] to [end date].

## What Cytron may do
- Read the public pages, public files and domain records of the website above
- Check the connection, browser protections, cookies, forms, email records and visible software versions
- Compare software names and versions with public lists of known problems, without sending the website address
- Use an AI model on Cytron's own server to help read the results, with a person reviewing the report

## What Cytron will not do
- Guess passwords or try to log in
- Inject code or try to break in
- Change, copy or delete data
- Run tests that are meant to slow down or stop the website

## Limits
This is an outside check of public information. It is not a penetration test, and it cannot promise that a website is 100% secure. Anything that could not be confirmed is written in the report as unknown.

## Price
Fixed price: [amount in AUD, and whether GST is included]

## Stopping the check
The client can stop the check at any time by calling ${TRUST.phone}. Cytron also stops if the website blocks or refuses the requests.

## Confirmation
I confirm that I own this website, or that I am allowed to authorise this check for the business. I authorise Cytron to carry out the check described above.

Name: ${lead.name}
Signature: ______________________________
Date: ____ / ____ / ________

For Cytron
Name: [your name]
Signature: ______________________________
Date: ____ / ____ / ________`
}

function report(lead: TemplateLead, today: string) {
  return `# Website security report

Prepared for: ${lead.businessName}
Website: ${lead.website || '[website address]'}
Date of the check: [date of the check]
Report date: ${today}
Reviewed by: [your name], Cytron

## Summary
[Two or three sentences in plain English: the overall picture and the most important thing to fix.]

Needs fixing: [number]
Already protected: [number]
Could not be checked: [number]

## What to do first
- [first action, who should do it and by when]
- [second action, who should do it and by when]
- [third action, who should do it and by when]

## What needs fixing
Problem: [short name]
How serious: [high, medium or low]
What we saw: [evidence, without passwords, keys or personal data]
Why it matters: [what it could mean for the business and its customers]
How to fix it: [clear step for whoever looks after the website]

[Copy the five lines above for each problem.]

## What is fine
- [protection already working]
- [protection already working]

## What we couldn't check
- [item and the reason]

## About this check
We looked at public pages and domain records only, with your written authorisation. We did not log in, try to break in or change anything. A known problem in a software version does not prove that it can be used against this website. This is not a penetration test, and no check can promise that a website is 100% secure.

Questions? Call ${TRUST.phone}.`
}

export function buildClientTemplate(id: TemplateId, lead: TemplateLead, today: string) {
  if (id === 'reply') return reply(lead)
  return id === 'authorisation' ? authorisation(lead) : report(lead, today)
}

/** Details still in [square brackets]. */
export function countBlanks(text: string) {
  return (text.match(/\[[^\]\n]+\]/g) ?? []).length
}

/** Text without the heading marks, ready to paste anywhere. */
export function toPlainText(text: string) {
  return text.replace(/^#{1,2} /gm, '')
}
