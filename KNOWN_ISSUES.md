# Known Issues

Bugs reported by QA and users. Each has a reproduction path.

---

## BUG-001 — Dashboard: Total Tickets always shows 0

**Page:** Dashboard  
**Severity:** High  
**Steps to reproduce:**
1. Log in
2. Go to Dashboard
3. Observe the "Total Tickets" stat card

**Expected:** Shows the actual total number of tickets  
**Actual:** Always displays 0 regardless of how many tickets exist

---

## BUG-002 — Dashboard: Open Tickets count is wrong

**Page:** Dashboard  
**Severity:** High  
**Steps to reproduce:**
1. Log in
2. Go to Dashboard
3. Observe the "Open Tickets" stat card

**Expected:** Shows count of tickets that are not done (todo + in-progress)  
**Actual:** Shows count of tickets with status "done" instead

---

## BUG-003 — Status badge: "In Progress" looks identical to "Done"

**Page:** Board, Tickets, Dashboard  
**Severity:** Medium  
**Steps to reproduce:**
1. Log in and navigate to the Board or Tickets page
2. Look at ticket status badges

**Expected:** "In Progress" badge should be blue, "Done" should be green  
**Actual:** Both "In Progress" and "Done" badges are green — impossible to tell apart

---

## BUG-004 — Board: Kanban column ticket count is incorrect

**Page:** Board  
**Severity:** Low  
**Steps to reproduce:**
1. Log in and go to Board
2. Look at the number badge on each column header

**Expected:** Badge shows the actual number of tickets in the column  
**Actual:** Badge always shows one less than actual (empty columns show -1)

---

## BUG-005 — Login: No error message shown on wrong password

**Page:** Login  
**Severity:** High  
**Steps to reproduce:**
1. Go to the login page
2. Enter a valid email with a wrong password
3. Click Submit

**Expected:** An error message appears ("Invalid credentials" or similar)  
**Actual:** Nothing happens — no error shown, user doesn't know why login failed

---

## BUG-006 — Tickets: Status filter works in reverse

**Page:** Tickets  
**Severity:** High  
**Steps to reproduce:**
1. Log in and go to Tickets
2. Select "Todo" from the Filter by Status dropdown

**Expected:** Only Todo tickets are shown  
**Actual:** All tickets EXCEPT Todo are shown — the filter is inverted

---

## BUG-007 — Users page crashes on load

**Page:** Users  
**Severity:** Critical  
**Steps to reproduce:**
1. Log in as admin
2. Navigate to Users page

**Expected:** Table of users is displayed  
**Actual:** Page crashes with a TypeError — white screen, no data shown

---

## BUG-008 — Board: Add ticket dialog does not close after creating a ticket

**Page:** Board  
**Severity:** Medium  
**Steps to reproduce:**
1. Log in and go to Board
2. Click "+ Add Ticket"
3. Fill in the title and click Create

**Expected:** Dialog closes and new ticket appears in the Todo column  
**Actual:** Dialog stays open after ticket is created — user can accidentally create duplicates

---

## BUG-009 — Settings: Password change sends wrong values to API

**Page:** Settings  
**Severity:** High  
**Steps to reproduce:**
1. Log in and go to Settings
2. Fill in Current Password, New Password, and Confirm Password
3. Click Update Password

**Expected:** API receives the current password for verification and the new password to set  
**Actual:** The fields are swapped — current password is sent as new password and vice versa. Password change always fails silently.

---

## BUG-010 — Users page accessible without login

**Page:** /users  
**Severity:** Critical  
**Steps to reproduce:**
1. Open a fresh browser (not logged in)
2. Navigate directly to http://localhost:3000/users

**Expected:** Redirect to login page  
**Actual:** Users page loads without any authentication — user management exposed publicly

---

## BUG-011 — Logout does not clear session — user remains logged in after page refresh

**Page:** All (Navbar logout)  
**Severity:** High  
**Steps to reproduce:**
1. Log in
2. Click Logout
3. Press F5 to refresh the page

**Expected:** User stays logged out, sees login page  
**Actual:** User is back in the dashboard — token was not removed from localStorage

---

## BUG-012 — Tickets page: all tickets show today's date instead of actual creation date

**Page:** Tickets  
**Severity:** Medium  
**Steps to reproduce:**
1. Log in and go to Tickets
2. Look at the "Created" column

**Expected:** Each ticket shows the date it was actually created  
**Actual:** All tickets show today's date regardless of when they were created
