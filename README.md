# IRBC Counselor App

A mobile-first web app for Iowa Regular Baptist Camp counselors with nautical theme and team-based color schemes.

## Features

✅ **Onboarding Flow**
- Counselor name, cabin selection
- Auto-populated team assignment
- Blue/Red team theme selection

✅ **Personalized Dashboard**
- Today's highlights
- Quick stats
- Upcoming events
- Personalized zip line time

✅ **Schedule Management**
- Master daily schedule
- Highlighted zip line times
- Activity rotations
- Counselor-only events marked

✅ **Competition System**
- Weekly competition schedule
- Game rules with detailed instructions
- Tournament schedule
- View by day/location/teams

✅ **Bible Verse Tracker**
- Daily submission form
- Submission history
- Notes field

✅ **Announcements Feed**
- Priority notifications
- Info updates
- Reminders

✅ **Resources Section**
- Sermon notes
- Follow-up questions
- Safety protocols
- Training materials

✅ **Reports**
- Maintenance request form
- Incident report form

✅ **Nautical Theme**
- Blue Team (House Azure) color scheme
- Red Team (House Crimson) color scheme
- Rope/anchor design elements
- Mobile-optimized interface

## Tech Stack

- **HTML5** - Structure
- **CSS3** - Styling with custom properties for theming
- **Vanilla JavaScript** - Functionality (no frameworks)
- **LocalStorage** - User preferences persistence

## File Structure

```
irbc-counselor-app/
├── index.html          # Main app structure
├── style.css           # All styling and themes
├── app.js              # App functionality
├── data.js             # Cabin mappings & schedules
└── README.md           # This file
```

## Deployment to GitHub Pages

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon → "New repository"
3. Name it: `irbc-counselor-app`
4. Make it **Public**
5. Don't initialize with README (we already have files)
6. Click "Create repository"

### Step 2: Upload Files

**Option A: Using GitHub Web Interface (Easiest)**

1. On your new repository page, click "uploading an existing file"
2. Drag and drop all 4 files:
   - index.html
   - style.css
   - app.js
   - data.js
3. Add commit message: "Initial commit"
4. Click "Commit changes"

**Option B: Using Git Command Line**

```bash
# Initialize git in your project folder
git init
git add .
git commit -m "Initial commit"

# Connect to GitHub (replace USERNAME with your GitHub username)
git remote add origin https://github.com/USERNAME/irbc-counselor-app.git
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Click "Pages" in left sidebar
4. Under "Source", select "main" branch
5. Click "Save"
6. Wait 1-2 minutes for deployment
7. Your app will be live at: `https://USERNAME.github.io/irbc-counselor-app/`

## Customization Guide

### Updating Schedule Data

Edit `data.js` to update:

- **Cabin assignments**: Modify `cabinTeamMap` object
- **Competition schedule**: Edit `competitionSchedule` object
- **Tournament schedule**: Update `tournaments` object
- **Daily schedule**: Modify `dailySchedule` array

### Updating Team Colors

Edit `style.css` CSS variables in `:root`:

```css
--blue-primary: #2c5f8d;    /* Main blue color */
--red-primary: #8d2c2c;     /* Main red color */
```

### Adding Game Rules

Edit `app.js` in the `showGameRules()` function to add more game rule content.

### Updating Announcements

Currently displays static sample announcements. To add Firebase:
1. Create a Firebase project
2. Add Firebase SDK to `index.html`
3. Connect to Firestore database
4. Update announcement display to pull from Firebase

## Future Enhancements (Firebase Integration)

When ready to add backend functionality:

1. **Real-time Verse Tracking**
   - Store submissions in Firebase Firestore
   - Display real-time stats for program directors

2. **Live Announcements**
   - Program directors can post announcements
   - Push notifications to counselors

3. **Team Scoring**
   - Real-time competition scores
   - Leaderboards

4. **Maintenance/Incident Reports**
   - Submit to Firebase
   - Email notifications to directors
   - Integration with eSPACE for maintenance

## Browser Compatibility

- ✅ iOS Safari 12+
- ✅ Android Chrome 80+
- ✅ Desktop Chrome, Firefox, Safari, Edge

## Testing Locally

1. Open `index.html` in a web browser
2. Go through onboarding flow
3. Test all navigation
4. Try different cabins/teams to see theme changes
5. Test on mobile device or use browser dev tools mobile view

## Support

For issues or questions, contact the IRBC Program Director team.

## License

Internal use for Iowa Regular Baptist Camp only.

---

**Built with ⚓ for IRBC Summer 2025**
