# 🎂 Birthday Gift Website - Customization Guide

## 📝 How to Personalize This Website

This beautiful birthday website is designed to be easily customizable! All the personal data is stored in JSON files in the `/src/data` folder.

---

## 🎨 Quick Customization Steps

### 1. **Update Basic Information** 📋

Edit `src/data/siteData.json`:

```json
{
  "herName": "Her Name Here",           // Change to birthday person's name
  "birthdayDate": "2025-12-25T00:00:00", // Set the birthday date (YYYY-MM-DD)
  "landingPage": {
    "title": "Your custom title",
    "subtitle": "Your custom subtitle",
    "buttonText": "Your button text"
  },
  "finalMessage": {
    "title": "Happy Birthday, Name!",
    "message": "Your heartfelt birthday message here...",
    "quote": "Your favorite quote"
  }
}
```

---

### 2. **Add Your Photos & Memories** 📸

Edit `src/data/memories.json`:

```json
[
  {
    "id": 1,
    "image": "https://your-image-url.com/photo.jpg", // Use image URLs
    "caption": "Your memory caption here",
    "date": "Month Year"
  }
]
```

**Tips for Images:**
- Use free image hosting: [Unsplash](https://unsplash.com), [Imgur](https://imgur.com), or your own hosting
- Or upload to `/public/images` folder and use: `"/images/photo.jpg"`
- Recommended size: 800x800px for best quality

---

### 3. **Personalize Love Notes** 💌

Edit `src/data/notes.json`:

```json
[
  {
    "id": 1,
    "title": "Your note title",
    "content": "Your heartfelt message here..."
  }
]
```

Add as many notes as you want! Each note will appear in a beautiful card.

---

### 4. **Create Your Timeline** 🌟

Edit `src/data/timeline.json`:

```json
[
  {
    "id": 1,
    "date": "January 14, 2024",
    "title": "The Day We Met ✨",
    "description": "Your story about this special moment...",
    "image": "https://your-image-url.com/photo.jpg"
  }
]
```

Tell your love story chronologically with dates, titles, descriptions, and photos!

---

## 🎵 Adding Background Music (Optional)

1. Find a soft instrumental track (piano, guitar, etc.)
2. Add the music file to `/public/music/background.mp3`
3. Uncomment the source line in `src/components/MusicToggle.jsx`:

```jsx
<audio ref={audioRef} loop>
  <source src="/music/background.mp3" type="audio/mpeg" />
</audio>
```

---

## 🎨 Customizing Colors

Want to change the color scheme? Edit `tailwind.config.js`:

```javascript
colors: {
  'pastel-pink': '#FFD4E5',     // Change to your preferred pink
  'pastel-lavender': '#E5D4FF',  // Change to your preferred lavender
  'pastel-peach': '#FFE5D4',     // Change to your preferred peach
  'pastel-gold': '#FFE5B4',      // Change to your preferred gold
}
```

---

## 🚀 Running the Website

1. **Install dependencies** (first time only):
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

---

## 🌐 Deploying to Production

### Deploy to Vercel (Recommended):
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click "Deploy" - done! ✨

### Deploy to Netlify:
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. "New site from Git"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Deploy! 🚀

---

## 📱 Tips for Best Results

✅ **DO:**
- Use high-quality images (at least 800px wide)
- Keep messages heartfelt but not too long
- Test on mobile devices
- Preview before sharing
- Personalize emojis to match your style

❌ **DON'T:**
- Use very large images (they'll slow down loading)
- Forget to update the birthday date
- Leave placeholder text

---

## 🎁 Special Features

- 🎉 **Confetti animation** on final page
- 💕 **Floating hearts** background
- ⏱️ **Live countdown timer** to birthday
- 🎵 **Background music** toggle
- 📱 **Fully responsive** (mobile-friendly)
- ✨ **Smooth animations** throughout
- 🎨 **Glassmorphism effects**
- 🔝 **Scroll to top** button

---

## 💝 Making It Even More Special

**Ideas to enhance:**
1. Record a video message and embed it
2. Create a slideshow of photos
3. Add hidden Easter eggs or inside jokes
4. Include voice messages
5. Create a quiz about your relationship
6. Add a photo booth section

---

## 🆘 Need Help?

If you encounter any issues:
1. Make sure all dependencies are installed: `npm install`
2. Clear browser cache and reload
3. Check browser console for errors (F12)
4. Ensure all JSON files have valid syntax

---

## 💖 Final Touch

Before presenting:
1. ✅ Check all names and dates
2. ✅ Test all images load correctly
3. ✅ Read through all messages
4. ✅ Test on mobile device
5. ✅ Make sure countdown shows correct time
6. ✅ Test the confetti celebration button

---

**Remember:** The most important ingredient is the love and thought you put into customizing this website. Every detail matters! 💕

**Happy Birthday to your special someone! 🎂✨**
