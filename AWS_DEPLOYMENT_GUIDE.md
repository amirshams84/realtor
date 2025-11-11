# AWS Deployment Guide for Next.js Application

## 🎯 **Recommended Options for Next.js on AWS**

### **Option 1: AWS Amplify Hosting** ⭐ **RECOMMENDED**
**Best for:** Easy deployment, automatic scaling, built-in CI/CD

**Pros:**
- ✅ Easiest to set up
- ✅ Automatic SSL certificates
- ✅ Built-in CDN (CloudFront)
- ✅ Automatic deployments from Git
- ✅ Supports Next.js SSR and API routes
- ✅ Free tier available

**Cons:**
- ⚠️ Less control over server configuration
- ⚠️ Can be more expensive at scale

---

### **Option 2: AWS EC2 + Nginx**
**Best for:** Full control, custom configurations

**Pros:**
- ✅ Full server control
- ✅ Can be very cost-effective
- ✅ Custom configurations possible

**Cons:**
- ⚠️ Requires manual setup and maintenance
- ⚠️ You manage security updates
- ⚠️ More complex deployment process

---

### **Option 3: AWS App Runner**
**Best for:** Containerized deployments, automatic scaling

**Pros:**
- ✅ Fully managed
- ✅ Automatic scaling
- ✅ Container-based (Docker)

**Cons:**
- ⚠️ Requires Docker knowledge
- ⚠️ More expensive than EC2

---

## 💰 **COST ESTIMATES**

### **AWS Amplify Hosting** (Recommended)

**Free Tier (First 12 months):**
- 5 GB storage
- 15 GB data transfer/month
- 1,000 build minutes/month
- **Cost: $0/month**

**Paid Tier (After free tier or higher usage):**
- Storage: $0.023/GB/month
- Data Transfer: $0.15/GB (first 10 TB)
- Build Time: $0.01/build minute
- **Estimated Cost: $5-25/month** for small to medium traffic

**Example Monthly Cost (Moderate Traffic):**
- 10 GB storage: $0.23
- 50 GB data transfer: $7.50
- 500 build minutes: $5.00
- **Total: ~$12-15/month**

---

### **AWS EC2 (t3.small instance)**

**Instance Costs:**
- t3.small (2 vCPU, 2 GB RAM): ~$15/month
- t3.medium (2 vCPU, 4 GB RAM): ~$30/month
- **Data Transfer:** First 1 GB free, then $0.09/GB

**Additional Costs:**
- Elastic IP: Free (if attached to running instance)
- Storage (EBS): ~$0.10/GB/month (20 GB = $2/month)

**Total Estimated Cost: $17-35/month**

**Free Tier Option:**
- t2.micro (1 vCPU, 1 GB RAM): **FREE for 12 months**
- After free tier: ~$8-10/month

---

### **AWS App Runner**

**Pricing:**
- CPU: $0.064/vCPU-hour
- Memory: $0.007/GB-hour
- Requests: $0.0000004/request

**Estimated Cost:**
- Small app (0.5 vCPU, 1 GB): ~$25-40/month
- Medium app (1 vCPU, 2 GB): ~$50-80/month

---

## 🚀 **DEPLOYMENT STEPS: AWS Amplify (Recommended)**

### **Prerequisites:**
1. AWS Account (create at [aws.amazon.com](https://aws.amazon.com))
2. GitHub/GitLab/Bitbucket account with your code
3. Domain name (optional, but recommended)

### **Step 1: Prepare Your Code**

1. **Push code to Git repository:**
```bash
git init
git add .
git commit -m "Ready for AWS deployment"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Verify build works:**
```bash
npm run build
```

### **Step 2: Deploy to AWS Amplify**

1. **Go to AWS Amplify Console:**
   - Visit [console.aws.amazon.com/amplify](https://console.aws.amazon.com/amplify)
   - Sign in to your AWS account

2. **Create New App:**
   - Click "New app" → "Host web app"
   - Choose your Git provider (GitHub, GitLab, Bitbucket, or CodeCommit)
   - Authorize AWS to access your repository

3. **Select Repository:**
   - Choose your repository
   - Select the branch (usually `main` or `master`)

4. **Configure Build Settings:**
   - Amplify should auto-detect Next.js
   - The `amplify.yml` file is already configured in your repo
   - Review and confirm settings

5. **Review and Deploy:**
   - Review settings
   - Click "Save and deploy"
   - Wait for build to complete (~5-10 minutes)

6. **Access Your Site:**
   - Amplify provides a URL: `https://<app-id>.amplifyapp.com`
   - Your site is live!

### **Step 3: Custom Domain (Optional)**

1. In Amplify Console, go to "Domain management"
2. Click "Add domain"
3. Enter your domain name
4. Follow DNS configuration instructions
5. Wait for SSL certificate (usually 1-2 hours)

---

## 🐳 **ALTERNATIVE: Deploy with Docker + EC2/App Runner**

If you prefer containerized deployment:

### **Step 1: Enable Standalone Output**

Uncomment the `output: 'standalone'` line in `next.config.js`:

```javascript
const nextConfig = {
  output: 'standalone', // Uncomment this for Docker
  // ... rest of config
}
```

### **Step 2: Build Docker Image**

```bash
docker build -t realtor-app .
```

### **Step 3: Test Locally**

```bash
docker run -p 3000:3000 realtor-app
```

### **Step 4: Deploy to EC2**

1. Launch EC2 instance (Ubuntu 22.04 LTS)
2. Install Docker:
```bash
sudo apt update
sudo apt install docker.io docker-compose -y
sudo systemctl start docker
sudo systemctl enable docker
```

3. Clone repository and build:
```bash
git clone <your-repo>
cd Realtor
docker build -t realtor-app .
docker run -d -p 3000:3000 --name realtor --restart unless-stopped realtor-app
```

4. Set up Nginx reverse proxy (optional but recommended)

---

## 📋 **PRE-DEPLOYMENT CHECKLIST**

Before deploying, ensure:

- [x] ✅ Build passes (`npm run build`)
- [x] ✅ No linter errors
- [x] ✅ All pages have SEO metadata
- [x] ✅ 404 page has Navbar/Footer
- [x] ✅ Error boundaries implemented
- [x] ✅ Form validation improved
- [x] ✅ Console.log statements removed
- [ ] ⚠️ Contact form email service (deferred - not critical)
- [ ] ⚠️ Domain name ready (optional)
- [ ] ⚠️ SSL certificate (automatic with Amplify)

---

## 🔧 **POST-DEPLOYMENT TASKS**

### **1. Set Up Monitoring (Optional but Recommended)**

**AWS CloudWatch:**
- Free tier: 10 custom metrics, 5 GB log ingestion
- Cost: ~$0-5/month for small apps

**Or use free alternatives:**
- Google Analytics (free)
- Sentry (free tier available)

### **2. Set Up CDN (Already Included with Amplify)**

Amplify includes CloudFront CDN automatically.

### **3. Backup Strategy**

- Code: Already in Git (backed up)
- Static assets: In `public/` folder (version controlled)
- No database needed (static site)

---

## 💡 **COST OPTIMIZATION TIPS**

1. **Use AWS Free Tier:**
   - Amplify: 5 GB storage, 15 GB transfer free
   - EC2: t2.micro free for 12 months

2. **Optimize Images:**
   - Already using Next.js Image optimization
   - Consider compressing images before upload

3. **Enable Caching:**
   - Amplify handles this automatically
   - Static pages are cached

4. **Monitor Usage:**
   - Set up billing alerts in AWS Console
   - Monitor CloudWatch metrics

---

## 🎯 **RECOMMENDATION**

**For your Next.js real estate website, I recommend:**

### **AWS Amplify Hosting**
- **Why:** Easiest setup, automatic scaling, built-in CDN
- **Cost:** $0-15/month (likely $0-5/month for low traffic)
- **Setup Time:** 15-30 minutes
- **Maintenance:** Minimal (automatic updates)

### **Alternative: EC2 t2.micro (Free Tier)**
- **Why:** Free for 12 months, full control
- **Cost:** $0/month (first year), then ~$8-10/month
- **Setup Time:** 2-3 hours
- **Maintenance:** Manual (you manage updates)

---

## 📝 **QUICK START: AWS Amplify**

1. **Push code to GitHub:**
```bash
git add .
git commit -m "Ready for deployment"
git push
```

2. **Go to AWS Amplify Console:**
   - [console.aws.amazon.com/amplify](https://console.aws.amazon.com/amplify)

3. **Click "New app" → "Host web app"**

4. **Connect repository and deploy**

5. **Done!** Your site will be live in ~10 minutes

---

## 🔐 **SECURITY CONSIDERATIONS**

1. **Environment Variables:**
   - Don't commit `.env` files
   - Add to Amplify environment variables in console

2. **HTTPS:**
   - Automatic with Amplify
   - Free SSL certificates

3. **Rate Limiting:**
   - Consider adding rate limiting to contact form
   - AWS WAF available (additional cost)

---

## 📊 **EXPECTED MONTHLY COSTS**

### **Low Traffic (< 1,000 visitors/month):**
- **Amplify:** $0-5/month
- **EC2 t2.micro:** $0/month (free tier) or $8-10/month

### **Medium Traffic (1,000-10,000 visitors/month):**
- **Amplify:** $10-20/month
- **EC2 t3.small:** $17-25/month

### **High Traffic (10,000+ visitors/month):**
- **Amplify:** $20-50/month
- **EC2 t3.medium:** $30-40/month

---

## 🆘 **TROUBLESHOOTING**

### **Build Fails:**
- Check build logs in Amplify console
- Ensure `npm run build` works locally
- Check Node.js version (should be 18+)

### **Site Not Loading:**
- Check Amplify deployment status
- Verify build completed successfully
- Check CloudWatch logs

### **Images Not Loading:**
- Verify image domains in `next.config.js`
- Check CORS settings if using external images

---

## 📚 **ADDITIONAL RESOURCES**

- [AWS Amplify Documentation](https://docs.aws.amazon.com/amplify/)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- [AWS Pricing Calculator](https://calculator.aws/)
- [AWS Free Tier](https://aws.amazon.com/free/)

---

## ✅ **READY TO DEPLOY?**

Your application is ready! The easiest path is:

1. Push code to GitHub
2. Deploy via AWS Amplify (15 minutes)
3. Get free URL: `https://<app-id>.amplifyapp.com`
4. Add custom domain later (optional)

**Estimated Total Cost: $0-15/month** (likely $0-5/month for low traffic)

