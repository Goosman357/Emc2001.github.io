/**
 * CHAMBERS FILE — configuration
 * ------------------------------
 * This is the only file you edit to change what the homepage shows.
 * The comments are the instructions. The page does not have a settings
 * screen, on purpose: GitHub Pages can only show files that are saved
 * in the repository.
 *
 * HOW A DOCUMENT OR VIDEO GETS ON THE HOMEPAGE
 * 1. Put the file in the files/ folder, next to index.html.
 *    Good name:  files/motion-to-compel.pdf
 *    Avoid spaces. Paths are case-sensitive.
 * 2. Copy one of the items below and change the fields.
 * 3. Set file to the path FROM index.html, with no leading slash:
 *       file: "files/motion-to-compel.pdf"
 *    A leading slash breaks a GitHub project site
 *    (https://yourname.github.io/your-repo/). The browser would
 *    request https://yourname.github.io/files/... and skip the
 *    repository name, so the card opens a missing file.
 * 4. Commit and push. index.html reads this config and draws a
 *    card for every item. Open the card to read a PDF or play a
 *    video on the page itself.
 *
 * KINDS
 *   pdf     opens in the page
 *   video   plays in the page (.mp4 or .webm). For YouTube, put the
 *           watch URL in href and you may omit file.
 *   image   shows the picture
 *   doc     Word and similar: download only. Browsers will not
 *           preview them inside the page.
 *   link    any other https address
 *
 * VIDEO SIZE
 * GitHub rejects a single file over 100 MB. For a long recording,
 * host it on YouTube or Drive and use href instead of file.
 *
 * FIELDS
 *   id         short unique name, no spaces
 *   title      what you want on the card
 *   file       path inside this folder, or leave it off if you use href
 *   href       full https link, if the file is not in the repository
 *   kind       pdf | video | image | doc | link
 *   category   any label; it becomes a filter on the page
 *   date       YYYY-MM-DD
 *   status     Draft | Filed | Exhibit | Internal
 *   notes      one or two lines on the card
 *
 * Do not delete `export const DOCKET`. index.html reads that name.
 */

export const DOCKET = {
  matter: "Voss v. Voss",
  court: "Sample Circuit Court, Family Division",
  caseNumber: "2026-DR-00418",
  role: "Paralegal workfile",
  updated: "2026-12-04",
  intro:
    "Each card is one entry in the config. The file it opens sits in the files folder next to the homepage.",
  showAttachGuide: true,
  items: [
    {
      id: "notice-of-filing",
      title: "Notice of Filing Financial Affidavit",
      file: "files/notice-of-filing.pdf",
      kind: "pdf",
      category: "Pleadings",
      date: "2026-11-02",
      status: "Filed",
      notes: "Sample cover so a filed paper has a different mark from a draft. Replace with the clerk-stamped copy.",
    },
    {
      id: "petition",
      title: "Petition for Dissolution of Marriage",
      file: "files/petition-for-dissolution.pdf",
      kind: "pdf",
      category: "Pleadings",
      date: "2026-11-05",
      status: "Draft",
      notes: "Working caption and prayer. Confirm residency, children, and the relief requested before anyone treats this as a filing.",
    },
    {
      id: "parenting-plan",
      title: "Proposed Parenting Plan",
      file: "files/parenting-plan.pdf",
      kind: "pdf",
      category: "Pleadings",
      date: "2026-11-12",
      status: "Draft",
      notes: "Week-on / week-off sketch and holiday split. Not a signed plan and not a complete statutory form.",
    },
    {
      id: "support-worksheet",
      title: "Child Support Guidelines Worksheet",
      file: "files/child-support-worksheet.pdf",
      kind: "pdf",
      category: "Disclosure",
      date: "2026-11-18",
      status: "Internal",
      notes: "Inputs to gather: both incomes, the children's insurance premium, daycare, and overnights. No support number is invented here.",
    },
    {
      id: "disclosure",
      title: "Mandatory Disclosure Checklist",
      file: "files/mandatory-disclosure-checklist.pdf",
      kind: "pdf",
      category: "Disclosure",
      date: "2026-11-18",
      status: "Internal",
      notes: "Tick list for the financial packet: affidavit, taxes, pay, accounts, and the house. Use your circuit's real list.",
    },
    {
      id: "exhibit-a",
      title: "Exhibit A — Photograph Log, Marital Home",
      file: "files/exhibit-a-home-log.pdf",
      kind: "pdf",
      category: "Exhibits",
      date: "2026-11-20",
      status: "Exhibit",
      notes: "Cover sheet only. The photographs are not in this sample. Mark prints with the letter, date, and photographer.",
    },
    {
      id: "hearing-outline",
      title: "Hearing Outline — Temporary Relief",
      file: "files/hearing-outline.pdf",
      kind: "pdf",
      category: "Hearing",
      date: "2026-12-01",
      status: "Internal",
      notes: "Attorney folder notes: service, time-sharing, exclusive use, and what not to ask for without affidavits.",
    },
    {
      id: "hearing-prep",
      title: "Hearing Prep Briefing",
      file: "files/hearing-prep.mp4",
      kind: "video",
      category: "Hearing",
      date: "2026-12-04",
      status: "Internal",
      notes: "Short sample clip. Replace files/hearing-prep.mp4 with your own, or point href at YouTube if the recording is over 100 MB.",
    },
    // Copy a block above to attach another file. Two patterns:
    //
    // {
    //   id: "motion",
    //   title: "Motion to Compel",
    //   file: "files/motion-to-compel.pdf",
    //   kind: "pdf",
    //   category: "Pleadings",
    //   date: "2026-12-04",
    //   status: "Draft",
    //   notes: "What this document is, in one or two lines.",
    // },
    //
    // {
    //   id: "deposition",
    //   title: "Deposition clip",
    //   href: "https://www.youtube.com/watch?v=VIDEO_ID",
    //   kind: "video",
    //   category: "Hearing",
    //   date: "2026-12-04",
    //   status: "Internal",
    //   notes: "Played on the page from the href. No file in the repository.",
    // },
  ],
};
