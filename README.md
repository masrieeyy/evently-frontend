# **Simple Event Management Platform**

_Course: CSC443_ – Fall 2025

_Project Part 1_ – Frontend Development

_Group Name:_ NetNinjas

_link for the live deployement:_ https://web-project-group-j16krj86w-hicham004s-projects.vercel.app/

### **Team Members:**
Hicham Saad - 202208901

Mustafa Hammoud – 202308271

Mohammad Masri – 202203314

Ahmad Al Mawla – 202201090

## **Overview**

This project is a Simple Event Management Platform built as part of the CSC443 course (Part 1: Frontend Phase).
Our goal was to design and implement a clean, responsive, and interactive web app that allows users to:

browse and view events
create and manage their own events
RSVP to attend
switch between light and dark mode
manage their personal profile

We focused on usability, design consistency, and making sure each component is reusable and easy to maintain.
This is the first phase — the backend (real data persistence) will come in Project Part 2.

## **Tech Stack**

React (Vite) – frontend framework
React Router–for page navigation
Tailwind CSS –styling and responsive layout
Framer Motion– animations and page transitions
Lucide React – icons
Local JSON (mock data)–simulating backend CRUD

We deployed the final version using Vercel, since it’s fast, free, and easy to link directly from GitHub.

## **Setup Instructions ,Running Locally**
### 1-Clone the repository

git clone https://github.com/ahmaddmawla/web-project-group.git
cd web-project-group


### 2-Install dependencies
Dependencies
This project uses:

- React 18  

- React Router DOM for navigation  

- Tailwind CSS for styling  

- Framer Motion for animations  

- JSON Server for mock backend  

- Lucide React & Font Awesome for icons

npm install

it includes them all

### 3-Start the JSON Server (mock backend)

npx json-server --watch db.json --port 3001

This command launches a small local REST API that serves mock data for events, users, and venues.

### 4-Run the frontend

npm run dev

The app will start on http://localhost:5173 by default.

register new email password or login using sample account from db: emial:hicham@evently.com / password:hichamhicham

## **Project Structure:**
_i dont know why its appearing weirdly on github_

src/

 ┣ components/

 ┃ ┣ Navbar.jsx

 ┃ ┣ ThemeToggle.jsx

 ┃ ┗ EventCard.jsx

 ┣ pages/

 ┃ ┣ HomePage.jsx

 ┃ ┣ AllEvents.jsx

 ┃ ┣ EventDetails.jsx

 ┃ ┣ VenueDetails.jsx

 ┃ ┣ EventForm.jsx

 ┃ ┣ MyAttending.jsx

 ┃ ┣ Profile.jsx

 ┃ ┣ Login.jsx

 ┃ ┗ Register.jsx

 ┣ store/

 ┃ ┗ AppStore.jsx

 ┣ index.css

 ┗ main.jsx

Everything is component-based and linked through React Router.
All user and event data are simulated using local JSON (mock CRUD).

## **Core Features:**

Homepage: Overview + featured events

All Events: List view with search & filtering

Event Details: Full details, venue info, RSVP toggle

Add/Edit Events: Create or modify events (with local state updates)

My Attending: List of events the logged user RSVP’d to

Profile Page: View and edit user info + password + toggle theme

Light/Dark Mode: Global theme switcher

Login & Register: Basic user login simulation

The Contact Us page. It includes a working form layout, social media icons

## **Responsiveness**

We made sure the entire design follows mobile-first principles.
It adapts perfectly to phones, tablets, and desktops using Tailwind’s responsive utilities.
We also tested on multiple screen sizes to ensure no layout breaks.

## **Design & Interactivity**

-We focused on making the design minimal but aliv:

-animated gradients and hover effects

-page fade transitions with Framer Motion

-subtle glow and glass effects in dark mode

-consistent buttons, spacing, and color palette

-It took a few tries to get the colors and layout to feel modern without being too flashy.

-We used Tailwind’s flexibility to maintain a clean look across all pages.

## **Explanation of Mock Data**

All data (events, users, and venues) is stored locally in db.json and fetched via JSON Server (http://localhost:3001).

The app simulates real backend behavior by performing CRUD operations:
**(ONLY LOCALLY, or by running npx json-server --watch db.json --port 3001, while using the platform's link lively deployed)**
GET /events – loads all events

POST /events – adds a new event

PUT /events/:id – edits an existing event

DELETE /events/:id – removes an event

PATCH /events/:id – toggles RSVP (attending/unattending)

These requests are handled through fetch() in AppStore.jsx, giving the full illusion of a dynamic backend without requiring a real server.

### **Challenges Faced**

Mock Data Management:
Handling CRUD with mock arrays in React without a backend took a bit of tinkering.
We used a central AppStore.jsx to manage all data globally with React context.

Dark Mode Styling:
Keeping form inputs visible and readable in both themes was tricky — especially ensuring dark mode didn’t make text disappear on white fields .

Animations:
Making transitions smooth but not heavy on performance required testing different durations and easing values.

Responsiveness:
Balancing spacing for large screens and small phones needed a few refactors, especially for event cards and the navbar layout.

### **What We Learned**

We learned how to:

-structure a real React project with reusable components

-manage app-wide state using Context

-implement responsive design from scratch using Tailwind

-simulate CRUD operations without a backend

-deploy a full frontend app using Vercel

-This phase also helped us practice team collaboration using GitHub and version control.

### **Final Touches**

We added:

-glowing cards and hover animations

-password eye toggle

-motion transitions between pages

-profile editing with password field

-consistent rounded corners and modern color gradients

-These little details made the UI feel way more professional and “alive”.