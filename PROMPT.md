# Prompts

---

## 1

Create a React project using Vite and Tailwind CSS.

Requirements:
- Use functional components
- Configure Tailwind properly
- Folder structure should be clean and scalable:
  src/
    components/
    pages/
    data/
- Remove unnecessary boilerplate

Also create a basic layout file (App.jsx) with a dark background.

---

## 2

I am trying to replicate a dark admin dashboard (pixel perfect ).

Main requirements:
Layout:
- Full screen dashboard with dark theme
- Left sidebar (fixed, around 70-90px width) with vertical icons
- Sidebar should have greenish gradient background
- Active icon should be highlighted 
- Main content area should have proper padding and spacing

Top Section:
- A big card showing "Performance" chart
- Line chart with months Jan to Dec
- Smooth curve line (not straight lines)
- Dark theme styling (no bright backgrounds)
- Some small buttons on top right like "Accounts", "Purchases", "Sessions"

Below that:
- 4 stats cards in a row
- Each card should have:
  - circular icon (left)
  - title (small text)
  - big value (like 150GB, +45K etc)
  - small subtitle below
- Cards should look clean, slightly rounded and little shadow

Next row:
- 3 cards in grid
  1. Total Shipments (small line chart)
  2. Daily Sales (bar chart)
  3. Completed Tasks (line chart)
- Keep charts simple but visually matching dark theme

Below that:
- Two sections side by side:

1) Tasks section:
- Title like "Tasks (5)" and "Today"
- List of tasks with checkbox
- Some tasks checked, some unchecked
- Each task should have:
  - title
  - small description (2 lines maybe)
- Add small edit icon or something on right side (optional)
- UI should feel like todo list

2) Management Table:
- Table with columns like:
  Name, Job, Salary, Milestone, Actions
- Each row should have avatar + name
- Progress bar for milestone
- Actions icons (edit/delete or similar)
- Keep it simple, not overcomplicated

Last section:
- "Global Sales by Top Locations"
- Left side: list of countries with flag, sales number, percentage
- Right side: world map (you can use placeholder or simple image if map is complex)
- Layout should be horizontal (list + map)

Component structure:
- Break into reusable components:
  Sidebar
  StatsCard
  ChartCard
  TaskList
  Table
- Use props where needed (dont hardcode everything)

Other notes:
- Dont use inline styles
- Use Tailwind only
- Keep spacing consistent (not too tight)


Also keep code clean and readable, not messy.

---

## 3

the "Global Sales by Top Locations" section is not looking correct compared to design

issues i see that right side map is just random boxes, doesnt look like actual map layout

---

## 4

currently i am rendering a static svg world map but it feels heavy and not very clean

i want to replace this with datamaps (similar to the vue dashboard demo which uses datamaps + datamaps-subunits)

requirements:
- use datamaps to render world map instead of svg paths
- keep it inside react component (vite + react setup)
- map should render inside a container div using ref

main thing i need:
- when user hover on any country, it should turn white
- when mouse leaves, it should go back to original color
- add smooth transition if possible

styling:
- default country color should be muted gray/green (matching dark theme)
- hover color should be white
- no bright or random colors

implementation hints:
- use fills and geographyConfig in datamaps
- handle hover using highlightFillColor
- keep map simple, no need for zoom or extra features

important:
- dont overcomplicate integration with react
- just create a clean reusable component
- replace existing svg map only, dont touch rest of dashboard

---

## 5

lets go with react-simple-maps

i agree its better for react setup and cleaner than datamaps

requirement is simple:
- on hover, country should turn white
- default color muted (dark theme)
- smooth transition

no need for heavy interactivity, keep it simple

---

## 6

there are few behaviour and UI mismatches in my dashboard, need to fix them properly

1) Sidebar toggle behaviour:
- currently toggle is not handling state correctly
- requirement:
  - when user clicks toggle and sidebar expands, show toast "Sidebar mini activated..."
  - when user collapse sidebar ,show toast "Sidebar mini deactivated..."
- toast should appear top right and auto dismiss after few seconds

2) Sidebar content:
- when expanded → show full module names (Dashboard, Pages, Components, etc)
- when collapsed → show only icons


3) Top right segmented buttons (Accounts, Purchases, Sessions):
- currently styling does not match design
- fix styling:
  - buttons should look like connected segmented control
  - no gap between buttons
  - active button should have gradient/purple filled background
  - inactive buttons should have transparent background with border

- dont rewrite full layout
- only fix these parts cleanly

---

## 7

few small things still not matching correctly, need to fix them

1) Sidebar toast logic (important):
- currently logic is reversed
- requirement:
  - when sidebar expands, show "Sidebar mini activated..."
  - when sidebar collapses, show "Sidebar mini deactivated..."
- just fix the message mapping, dont change anything else

2) Tasks section edit icon:
- currently pencil icon only appears on hover which is wrong
- requirement:
  - edit (pencil) icon should always be visible on right side of each task row
  - alignment should match design (vertically centered with task content)
  - spacing between text and icon should be clean
- dont use hover to toggle visibility

3) Right side floating settings icon:
- currently missing in app
- requirement:
  - add a floating settings button on right side (like sticky icon)
  - it should be vertically centered on screen
  - slightly floating above content (fixed position)
  - dark background with white gear icon
  - add subtle shadow and hover effect

---

## 8

Fix sidebar layout and hover behaviour 

Need to fix below things:

1. Remove logo
- remove the "V" logo from top of sidebar
- dont leave empty space after removing it, it should adjust properly

2. Sidebar toggle position
- move sidebar toggle ABOVE the sidebar (outside of it)
- toggle should always stay visible on top-left
- green sidebar should start AFTER the toggle, not overlap it

3. Sidebar spacing
- fix spacing so sidebar starts nicely below toggle
- right now its looking misaligned 

4. Hover expand
- sidebar is not expanding smoothly
- when user hover ANYWHERE on green sidebar area, it should expand
- not only on icons, full sidebar area should trigger it
- add smooth transition for expand/collapse
- use width transition ~250ms ease
- currently its instant jump, need smooth feel

5. Collapsed / expanded behaviour
- default = collapsed (icons only)
- on hover = expand + show full labels
- on mouse leave = collapse back smoothly

6. UX fixes
- no flickering while hover in/out
- no layout shift in main content
- keep everything stable
- text + icon alignment should stay clean while expanding
- spacing should not break

---

## 9

Make a PROMPT.MD file and add all the prompts into that file.

---

## 10

The prompts into MD file should be exactly looks like How I have sent you in chats.
