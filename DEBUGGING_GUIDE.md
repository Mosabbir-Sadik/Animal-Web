# 🔧 Complete Setup & Debugging Guide
**Wildlife Conservation Slider by Mosabbir Sadik**

## ⚡ Quick Start (Choose ONE method)

### Method 1: Using Batch File (Easiest)
```
1. Double-click "START.bat" in the project folder
2. Browser will show: http://localhost:8000
3. If Python not found, follow on-screen instructions
```

### Method 2: VS Code Live Server
```
1. Install "Live Server" extension in VS Code
2. Right-click on index.html
3. Select "Open with Live Server"
4. Project opens in browser automatically
```

### Method 3: Manual Python Server
```bash
# Open terminal in project folder
python -m http.server 8000

# Then open browser:
http://localhost:8000
```

### Method 4: Direct Open (Not Recommended)
```
Double-click index.html
⚠️ May not work due to CORS restrictions
```

---

## 🔍 Troubleshooting Steps

### STEP 1: Run Image Test First
```
1. Open test.html in your browser
2. You should see 4 wildlife images
3. Console shows "✓ SUCCESS" message
```

**If test.html works but index.html doesn't:**
→ Problem is in JavaScript initialization, not images
→ Check browser console for specific errors

**If test.html also fails:**
→ Check your internet connection
→ CDN images may be blocked
→ Try different browser

---

### STEP 2: Check Browser Console

**Open Console:**
- Chrome/Edge: Press `F12` or `Ctrl+Shift+J`
- Firefox: Press `F12` or `Ctrl+Shift+K`
- Safari: `Cmd+Option+C` (Mac)

**Look for these messages:**

✅ **Good Signs (Working):**
```
DOM Loaded - Starting initialization...
Found images: 4
All images loaded successfully!
✓ Texture 1 loaded successfully
✓ Texture 2 loaded successfully
✓ Texture 3 loaded successfully
✓ Texture 4 loaded successfully
Slider initialization: { imageCount: 4, canvasWidth: ... }
WebGL renderer created and appended to DOM
✓ Slider initialized successfully!
```

❌ **Bad Signs (Not Working):**

**Error: "THREE is not defined"**
```
Problem: Three.js library didn't load
Solution: 
1. Check internet connection
2. Try different browser
3. Clear browser cache (Ctrl+Shift+Delete)
4. Use incognito/private mode
```

**Error: "imagesLoaded is not defined"**
```
Problem: imagesLoaded library didn't load
Solution: Same as above
```

**Error: "CORS policy"**
```
Problem: Opened from file:// instead of http://
Solution: MUST use local server (see Quick Start above)
```

**Error: "Cannot read property of undefined"**
```
Problem: Slider trying to initialize before images ready
Solution: Already fixed in latest code, hard refresh:
- Windows: Ctrl+F5
- Mac: Cmd+Shift+R
```

---

### STEP 3: Clear Cache & Hard Refresh

Sometimes old cached files cause issues:

**Chrome/Edge:**
```
1. Press Ctrl+Shift+Delete
2. Select "Cached images and files"
3. Click "Clear data"
4. Hard refresh: Ctrl+F5
```

**Firefox:**
```
1. Press Ctrl+Shift+Delete
2. Select "Cache"
3. Click "Clear Now"
4. Hard refresh: Ctrl+F5
```

---

### STEP 4: Check Network Tab

**In browser console:**
```
1. Click "Network" tab
2. Refresh page (F5)
3. Look for RED items (failed to load)
```

**Should see all GREEN:**
- index.html
- styles.css
- script.js
- three.min.js (from CDN)
- gsap.min.js (from CDN)
- imagesloaded.pkgd.min.js (from CDN)
- leopard2.jpg
- lion2.jpg
- tiger2.jpg
- bear2.jpg

**If anything is RED:**
- Check internet connection
- Try different browser
- Disable ad blocker
- Use VPN if CDN is blocked in your region

---

## 🐛 Common Issues & Solutions

### Issue 1: Black Screen / No Images

**Symptoms:**
- Page loads but shows black screen
- No images visible
- Loading animation stuck

**Solutions (try in order):**

1. **Check if using local server**
   ```
   URL should be: http://localhost:8000
   NOT: file:///C:/Users/.../index.html
   ```

2. **Run test.html first**
   ```
   If test works → JavaScript issue
   If test fails → Network issue
   ```

3. **Clear cache and hard refresh**
   ```
   Ctrl+Shift+Delete → Clear cache
   Ctrl+F5 → Hard refresh
   ```

4. **Try different browser**
   ```
   Chrome → Most compatible
   Firefox → Second choice
   Edge → Usually works
   Safari → May need adjustments
   ```

5. **Check console for errors**
   ```
   F12 → Console tab
   Look for red error messages
   ```

---

### Issue 2: Loading Screen Won't Go Away

**Symptoms:**
- Blue loading animation stays forever
- Page seems stuck

**Solutions:**

1. **Check if images loading**
   ```
   F12 → Console → Should see "✓ Texture X loaded"
   If not loading → Network issue
   ```

2. **Automatic fallback should trigger**
   ```
   After 5 seconds, loading screen auto-removes
   If still stuck → JavaScript error
   ```

3. **Manual fix**
   ```
   F12 → Console → Type:
   document.body.classList.remove('loading')
   
   Then check console for errors
   ```

---

### Issue 3: Images Load But No Slider Effect

**Symptoms:**
- Images appear but don't change
- No displacement effect
- Arrows don't work

**Solutions:**

1. **Check WebGL support**
   ```
   Visit: https://get.webgl.org/
   Should see spinning cube
   If not → Update graphics drivers
   ```

2. **Check Three.js loaded**
   ```
   F12 → Console → Type: THREE
   Should see object, not "undefined"
   ```

3. **Check initialization**
   ```
   Console should show:
   "Slider initialized successfully!"
   
   If not → Check for JavaScript errors above it
   ```

---

### Issue 4: Arrow Buttons Not Working

**Symptoms:**
- Can see arrows at bottom
- Clicking does nothing
- No slide changes

**Solutions:**

1. **Check console for errors**
   ```
   F12 → Console
   Look for errors when clicking
   ```

2. **Check if slider initialized**
   ```
   Console should have:
   "✓ Slider initialized successfully!"
   ```

3. **Try keyboard navigation**
   ```
   Press Left/Right arrow keys
   If works → Button event issue
   If not → Core slider issue
   ```

---

### Issue 5: Auto-Play Not Working

**Symptoms:**
- Slides don't change automatically
- Must click arrows manually

**This is actually a FEATURE:**
- Auto-play starts after page load
- Pauses when you interact (click/swipe/keyboard)
- Prevents annoying auto-play while browsing

**To verify it's working:**
```
1. Open page
2. Don't touch anything
3. Wait 3 seconds
4. Slide should change automatically
5. Click an arrow → Auto-play stops
```

---

## 📊 Performance Checks

### Check 1: Load Time
```
F12 → Network tab → Refresh page
Total load time should be under 3 seconds
```

### Check 2: Frame Rate
```
F12 → More tools → Performance monitor
FPS should be 50-60 (desktop)
FPS should be 30+ (mobile)
```

### Check 3: Memory Usage
```
F12 → Performance → Record for 10 seconds
Memory should not continuously increase
```

---

## 🔧 Advanced Debugging

### Enable Verbose Logging

Edit `js/script.js` and add at the top:
```javascript
// Add this after line 6
const DEBUG = true;

// Then add logs throughout code:
if (DEBUG) console.log('Debug info:', data);
```

### Check Library Versions

Open console and type:
```javascript
// Check Three.js
console.log('THREE version:', THREE.REVISION);

// Check GSAP
console.log('GSAP version:', gsap.version);

// Check imagesLoaded
console.log('imagesLoaded available:', typeof imagesLoaded);
```

### Test WebGL Capabilities

Console:
```javascript
const canvas = document.createElement('canvas');
const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
console.log('WebGL supported:', !!gl);
console.log('Max texture size:', gl.getParameter(gl.MAX_TEXTURE_SIZE));
```

---

## 📱 Mobile-Specific Issues

### Issue: Not working on mobile

**Check:**
1. Mobile browser supports WebGL (most modern ones do)
2. Using HTTP server (not file://)
3. Try landscape mode
4. Close other tabs (memory issue)
5. Update mobile browser

**Test on mobile:**
```
1. Get your computer's IP: ipconfig (Windows) or ifconfig (Mac/Linux)
2. Start server: python -m http.server 8000
3. On phone: http://YOUR_IP:8000
   Example: http://192.168.1.100:8000
```

---

## 🆘 Still Not Working?

### Last Resort Checklist:

- [ ] Opened test.html - works fine
- [ ] Using local server (http://localhost:8000)
- [ ] Cleared browser cache completely
- [ ] Tried different browser
- [ ] Internet connection working
- [ ] No errors in console (F12)
- [ ] All network requests succeeded (Network tab)
- [ ] WebGL test passed (https://get.webgl.org/)
- [ ] Updated graphics drivers
- [ ] Disabled ad blockers
- [ ] Tried incognito/private mode

### If ALL checked and STILL not working:

1. **Take a screenshot of:**
   - Browser console (F12 → Console tab)
   - Network tab showing failed requests
   - The actual page

2. **Note:**
   - Your OS (Windows/Mac/Linux)
   - Browser name and version
   - What you see vs. what you expect

3. **Get help:**
   - Email the developer
   - Create GitHub issue
   - Post in web development forum

---

## ✅ Success Indicators

**You'll know it's working when:**

1. ✓ Page loads in under 2 seconds
2. ✓ See wildlife image (leopard first)
3. ✓ Loading animation disappears
4. ✓ Can click left/right arrows
5. ✓ Smooth transition between images
6. ✓ Auto-play works (wait 3 seconds)
7. ✓ Console shows success messages
8. ✓ No red errors in console

**Console should show:**
```
DOM Loaded - Starting initialization...
Found images: 4
✓ Texture 1 loaded successfully
✓ Texture 2 loaded successfully
✓ Texture 3 loaded successfully
✓ Texture 4 loaded successfully
All images loaded successfully!
Initializing displacement slider...
Slider initialization: { imageCount: 4, canvasWidth: 1200, ... }
WebGL renderer created and appended to DOM
✓ Slider initialized successfully!
🐾 Wildlife Conservation Slider 
👨‍💻 Developed by Mosabbir Sadik 
⏱️ Auto-play enabled: 3 seconds
```

---

## 📞 Contact & Support

**Project Author:** Mosabbir Sadik

**For bugs and issues:**
- Check this guide first
- Run test.html for diagnostics
- Include console screenshots
- Report with OS and browser info

---

**Last Updated:** February 2026  
**Version:** 1.0.0  
**Status:** Production Ready ✅

---

*This guide covers 99% of common issues. If you're stuck, you're probably missing one small detail. Read carefully and try each step!*

