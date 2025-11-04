# Testing the Lock Screen Feature 🔒

## Quick Test Methods

### Method 1: Keyboard Shortcut (Easiest!)
Press **Ctrl + Shift + U** in your browser to toggle between locked and unlocked states.
- Check browser console (F12) to see "Test mode: UNLOCKED" or "Test mode: LOCKED"
- Press again to toggle back

### Method 2: Change Date Temporarily
In `src/App.jsx` line 18, temporarily change the unlock date:

**To test UNLOCKED state:**
```javascript
// Change this line:
const unlockDate = new Date('2025-11-06T00:00:00');

// To a past date:
const unlockDate = new Date('2025-11-01T00:00:00');
```

**To test countdown with quick unlock:**
```javascript
// Unlock in 10 seconds from now:
const unlockDate = new Date(Date.now() + 10000);
```

**To test countdown with 1 minute:**
```javascript
// Unlock in 1 minute from now:
const unlockDate = new Date(Date.now() + 60000);
```

Save the file and the page will auto-reload with hot module replacement!

## What to Test

### Lock Screen (Before Nov 6):
- ✅ Lock icon pulses
- ✅ Countdown timer shows Days, Hours, Minutes, Seconds
- ✅ Countdown updates every second
- ✅ Floating emojis animate in background
- ✅ Glassmorphism effects work
- ✅ Responsive on mobile

### Unlocked State (After Nov 6):
- ✅ Shows full landing page
- ✅ All sections visible (Memories, Notes, Timeline, Final Message)
- ✅ Music toggle works
- ✅ Scroll to top button appears
- ✅ Footer displays

## Remember!
**Before deployment, change the date back to:**
```javascript
const unlockDate = new Date('2025-11-06T00:00:00');
```
