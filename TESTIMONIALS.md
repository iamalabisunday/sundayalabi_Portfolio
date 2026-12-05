# Testimonials: drafts to send for approval

These are **drafts for real people to edit and approve**. Don't publish one until that person
has said yes to the wording and to their photo being used.

## 1. Message to send

> Hi [Name], I hope you're well! I'm updating my portfolio and would love to include a short
> note from you about working together on [project / at company].
>
> I've drafted something below to save you time. Please change anything, rewrite it in your
> own words, or send something completely different. Whatever you're comfortable with.
>
> [paste draft]
>
> Could I also use your profile photo next to it, and how should I write your name and role?
> Thank you!

## 2. Drafts

### A teammate at Arcanum Lab (2026, UI/UX & Frontend Developer)

> Sunday is the rare person who can design a screen in Figma in the morning and ship it in
> React by the afternoon. Sunday thinks about layout, states and edge cases before writing code,
> so those builds rarely needed rework. Sunday is also great to work with remotely: clear updates,
> thoughtful code reviews and always willing to help.

Name: ______  Role: ______ · Arcanum Lab

### A developer or product person at Pureworker (2024, UI/UX Designer)

> Sunday's Figma prototypes made our job as developers much easier. Every screen came with
> clear spacing, states and notes, and Sunday was always happy to walk us through the design and
> adjust when something didn't work in code. Sunday's focus on usability and accessibility
> improved the product.

Name: ______  Role: ______ · Pureworker

### Someone from one of the 4 projects you led as Team Lead

> Sunday kept our team organised and moving, breaking the work into clear tasks, reviewing
> code and keeping everyone in sync. We shipped on time.

Name: ______  Role: ______ · [Project name]

### A developer you built a project with

> Sunday is a great teammate: quick to pick up new tools, open to feedback and always
> willing to pair on a tricky bug. Sunday asks good questions and follows through on every
> task.

Name: ______  Role: ______ · [Project name]

## 3. Adding an approved testimonial to the site

1. Save their photo (square works best, about 300 × 300) as
   `public/images/testimonials/firstname-lastname.jpg`.
2. In `src/data/content.ts`, replace a placeholder in `testimonials` with:

```ts
{
  name: "Their Name",
  role: "Their role · Company",
  quote: "Their approved words, exactly as they wrote them.",
  photo: "/images/testimonials/firstname-lastname.jpg",
},
```

Without a photo, the card shows their initials instead.
