# Deployment Guide - Nest Nepal Landing Page

## 🚀 Quick Deploy to Vercel

### Option 1: GitHub + Vercel (Recommended)

#### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Nest Nepal landing page"

# Create a new repository on GitHub
# Then add the remote and push
git remote add origin https://github.com/YOUR_USERNAME/nest-nepal-landing.git
git branch -M main
git push -u origin main
```

#### Step 2: Deploy on Vercel

1. Go to [https://vercel.com/new](https://vercel.com/new)
2. Sign in with GitHub
3. Click "Import Project"
4. Select your `nest-nepal-landing` repository
5. Vercel will auto-detect Next.js settings:
   - **Framework Preset:** Next.js
   - **Build Command:** `next build`
   - **Output Directory:** `.next`
   - **Install Command:** `npm install`
6. Click "Deploy"
7. Wait 2-3 minutes for deployment
8. Your site is live! 🎉

#### Step 3: Get Your Live URL

After deployment, Vercel will provide:
- Production URL: `https://nest-nepal-landing.vercel.app`
- Custom domain option available

---

### Option 2: Vercel CLI

#### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

#### Step 2: Login to Vercel

```bash
vercel login
```

#### Step 3: Deploy

```bash
# Deploy to preview
vercel

# Or deploy directly to production
vercel --prod
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? (Select your account)
- Link to existing project? **N**
- What's your project's name? **nest-nepal-landing**
- In which directory is your code located? **./**

---

### Option 3: Deploy via Git (GitLab/Bitbucket)

The same process works for GitLab and Bitbucket:

1. Push code to GitLab/Bitbucket
2. On Vercel, select the respective Git provider
3. Import your repository
4. Deploy

---

## 🔧 Environment Variables (if needed in future)

If you need to add environment variables:

1. Create `.env.local` file in root:
```env
NEXT_PUBLIC_API_URL=your_api_url
```

2. In Vercel Dashboard:
   - Go to Project Settings
   - Navigate to Environment Variables
   - Add your variables
   - Redeploy

---

## 🌐 Custom Domain Setup

### Add Custom Domain to Vercel

1. Go to Project Settings → Domains
2. Add your domain (e.g., `www.nestnepal.com`)
3. Configure DNS records:

**For Vercel:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**For Root Domain:**
```
Type: A
Name: @
Value: 76.76.21.21
```

4. Wait for DNS propagation (up to 48 hours, usually faster)

---

## ⚡ Performance Checklist

Before deploying, ensure:

- ✅ All images are optimized
- ✅ No console errors in browser
- ✅ Build runs successfully: `npm run build`
- ✅ Production server works: `npm run start`
- ✅ Mobile responsive tested
- ✅ All links work correctly
- ✅ SEO meta tags present

---

## 🐛 Troubleshooting

### Build Fails on Vercel

**Issue:** Build command fails

**Solution:**
1. Check `package.json` has all dependencies
2. Ensure Node.js version compatibility (18+)
3. Check build logs for specific errors
4. Verify no TypeScript errors: `npm run build` locally

### Styling Issues

**Issue:** Styles don't appear

**Solution:**
1. Ensure `globals.css` is imported in `layout.tsx`
2. Check Tailwind config is correct
3. Verify PostCSS config exists

### 404 Errors

**Issue:** Routes not found

**Solution:**
1. Ensure using Next.js App Router structure
2. Check file naming conventions
3. Verify `page.tsx` files exist

---

## 📊 Monitoring Your Deployment

### Vercel Dashboard Features

1. **Analytics:** View visitor stats
2. **Deployments:** See all deployment history
3. **Logs:** Check runtime logs
4. **Performance:** Monitor Core Web Vitals
5. **Preview Deployments:** Every Git push creates preview

---

## 🔄 Continuous Deployment

Once connected to Git:

1. Push to `main` branch → Auto-deploy to production
2. Push to other branches → Create preview deployments
3. Pull Requests → Automatic preview URLs

---

## 📱 Testing Your Deployment

After deployment, test:

1. **Desktop View:** Chrome, Firefox, Safari
2. **Mobile View:** iOS Safari, Android Chrome
3. **Responsive Breakpoints:** 375px, 768px, 1024px, 1440px
4. **Performance:** Google PageSpeed Insights
5. **SEO:** Google Search Console

---

## ✅ Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] All sections visible
- [ ] Mobile menu works
- [ ] Countdown timer functions
- [ ] FAQ accordion works
- [ ] All buttons/links work
- [ ] Forms (if any) submit correctly
- [ ] No console errors
- [ ] Analytics connected (Google Analytics if needed)
- [ ] Custom domain configured (if applicable)

---

## 🎯 Submission Checklist for Internship

- [ ] Code pushed to GitHub
- [ ] Live deployment on Vercel
- [ ] Deployment URL shared: `https://your-project.vercel.app`
- [ ] README.md complete
- [ ] All requirements met:
  - [ ] Component-based structure ✅
  - [ ] Responsive design ✅
  - [ ] Production-ready code ✅
  - [ ] Both desktop & mobile layouts ✅
  - [ ] Deployed on Vercel ✅

---

## 🔗 Useful Links

- **Vercel Documentation:** [vercel.com/docs](https://vercel.com/docs)
- **Next.js Documentation:** [nextjs.org/docs](https://nextjs.org/docs)
- **Tailwind CSS:** [tailwindcss.com/docs](https://tailwindcss.com/docs)

---

## 📞 Need Help?

If you encounter issues during deployment:

1. Check Vercel deployment logs
2. Review build errors carefully
3. Test build locally first: `npm run build`
4. Consult Next.js documentation
5. Check Vercel status page

---

**Good Luck with Your Internship Application! 🚀**
