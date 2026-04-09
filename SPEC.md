# Workspace Booking System - Specification

## Project Overview
- **Project Name**: Workspace Booking System
- **Type**: Web Application (HTML/CSS/JS)
- **Core Functionality**: A professional interface for booking workspaces including offices, meeting rooms, labs, training halls, and workstations
- **Target Users**: Office employees

## UI/UX Specification

### Layout Structure
- **Header**: Logo, title, user info
- **Sidebar**: Filter controls (type, capacity, location, status)
- **Main Content**: Space cards organized by category in a grid
- **Modal**: Booking calendar and confirmation

### Responsive Breakpoints
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

### Visual Design
- **Primary Color**: #4A9FBF (King Saud University Blue - Light)
- **Secondary Color**: #8DD4E8 (Light Blue)
- **Accent Color**: #4A9FBF (Primary Blue for buttons and elements)
- **Available Status**: #00897B (Greenish Blue for available status)
- **Booked Status**: #E53935 (Red for booked status)
- **Pending Status**: #F9A825 (Yellow for pending status)
- **Text Primary**: #4A4A4A (Dark gray for primary texts)
- **Text Secondary**: #999999 (Gray for secondary texts)
- **Background**: #FFFFFF (White background)
- **Card Background**: #FFFFFF (White for cards)
- **Border Color**: #E0F2F7 (Very light blue borders)

### Typography
- **Font Family**: 'Cairo', sans-serif (Arabic support)
- **Headings**: Bold, 1.5rem - 2rem
- **Body**: Regular, 0.9rem - 1rem

### Components
1. **Space Card**
   - Icon representing space type
   - Name and location
   - Status badge (color-coded)
   - Available time
   - Book button

2. **Filter Panel**
   - Dropdown for space type
   - Dropdown for capacity
   - Dropdown for location
   - Toggle for available only

3. **Search Bar**
   - Icon input field
   - Real-time filtering

4. **Booking Modal**
   - Space info
   - Date picker
   - Time slots
   - Duration selector
   - Confirm/Cancel buttons

## Functionality Specification

### Space Categories & Data
1. **Offices**: Office 1-4 (4 spaces)
2. **Meeting Rooms**: Meeting Room 1-2 (2 spaces)
3. **Labs/Training Hall**: Prototyping Lab, Training Hall (2 spaces)
4. **Workstations**: 
   - Group A: A1-A4 (4 spaces)
   - Group B: B1-B2 (2 spaces)
   - Group C: C1-C4 (4 spaces)
   - Group D: D1-D4 (4 spaces)
   - Group E: E1-E2 (2 spaces)
   - Group F: F1-F4 (4 spaces)

### Core Features
1. Display all spaces with real-time status
2. Search by name/number
3. Filter by type, capacity, location, status
4. View booking calendar
5. Book spaces with custom duration
6. Cancel bookings
7. Prevent overlapping bookings
8. Store bookings in localStorage

### User Interactions
- Click space card → Open booking modal
- Click "Book Now" → Show time slots
- Select time → Show duration options
- Confirm → Save booking, update status
- Cancel → Close modal

### Data Handling
- All bookings stored in localStorage
- Booking includes: spaceId, userName, date, startTime, duration
- Status auto-updates based on current time

## Acceptance Criteria
1. All spaces displayed correctly by category
2. Search filters spaces in real-time
3. All filters work correctly
4. Booking modal shows available times
5. Cannot book already booked spaces
6. Can cancel own bookings
7. Color coding visible and correct
8. Responsive on all devices
