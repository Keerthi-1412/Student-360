# Student360

Student360 is a web app that keeps a college student's day in one place. It covers classes, attendance, deadlines, exams, study time, spending and campus events.

The part I care about most is attendance. Most portals just show a percentage. This app tells you what it means. Mark a class as present or absent and it says something like "you can skip 2 more classes" or "attend the next 6 in a row to get back to 75 percent".

## Why I made it

College stuff ends up scattered everywhere. Attendance is on one portal, marks are on another, deadlines get buried in group chats and nobody really tracks what they spend. I wanted one small app that takes a few seconds a day and actually helps you decide things, like whether you can afford to skip tomorrow.

It also had to work for any college, so the attendance target, grading scale and exam weightage are all editable. And it keeps everything on your own device. There are no accounts and no backend, your data lives in the browser's local storage.

## What is in it

Today shows the classes for the day and lets you mark each one present, absent or cancelled.

Dashboard gives a quick summary of attendance, CGPA, upcoming deadlines, the next exam and this month's spending.

Timetable is where you set up your weekly schedule with subject, day, time, room and class type.

Attendance shows the percentage per subject along with a plain message about how many classes you can skip or need to attend. You can edit the full history.

Academics holds marks by semester, calculates SGPA and CGPA on a 10 point scale, and works out the SGPA you need next to hit a target CGPA.

Exams has a countdown for each exam and an end sem calculator that tells you what you need to score to pass or reach a grade.

Assignments tracks deadlines with priority and status, and highlights anything due soon or overdue.

Study has a focus timer, a log of study hours and a weekly goal.

Expenses lets you log spending by category and set a monthly budget.

Events keeps track of hackathons, club events and fests, including registration status and deadlines.

Insights warns you early when attendance or test scores are heading the wrong way, and has a what if simulator for questions like "what happens if I skip 3 more classes".

Assistant answers questions in plain English using your own data.

Settings covers the attendance target, grade scale, weightages, semester names, budget, timer lengths, theme, and backup and restore.

## How the attendance maths works

Every class is stored as a record with a date, a subject and a status. You can also enter an opening balance for classes you attended before you started using the app. Cancelled classes are ignored.

Say you have attended A classes out of H held, and your target is T percent. If A times 100 is at least T times H, you are safe and can still skip floor(A times 100 / T) minus H classes. Otherwise you need to attend the next ceil((T times H minus 100 times A) / (100 minus T)) classes in a row.

## Trying it out

Open the app, go to Settings and press Load demo data. It fills everything with sample subjects, attendance, marks, exams and expenses so you can look around. The Dashboard, Insights and Attendance pages show the most. Press Clear all data when you want to start fresh. A new install always begins empty, the demo data only shows up when you ask for it.

## Running it locally

You need Node.js 18 or newer and Git.

```
git clone https://github.com/Keerthi-1412/Student-360.git
cd Student-360
npm install
npm run dev
```

Then open the address printed in the terminal, usually http://localhost:5173.

Other useful commands are npm run build for a production build, npm test to run the tests and npm run lint to check the code.

## Built with

React and TypeScript, TanStack Router and Start, Tailwind CSS, Vite, Recharts for the charts, Radix UI for the components, and the browser's local storage for saving data. The full list is in package.json.

## What is planned

Version 1.0 is done and covers everything listed above. Next up is a resume builder with PDF export and a shared club calendar. After that come logins with device sync and a local assistant using an open source model, then an installable offline version with reminders and some extra money features like split expenses and savings goals. The in app Updates page has the rest of the ideas.

## Contributing

If you find a bug or want to add something, open an issue or send a pull request. Adding the grading scale for another college is a nice and easy place to start.
