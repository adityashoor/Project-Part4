# LibraryHub Deployment Guide

## Netlify Deployment (Frontend)

### Quick Deploy Steps

1. **Push to GitHub**
   - Ensure your code is pushed to `https://github.com/adityashoor/Project-Part4.git`

2. **Deploy on Netlify**
   - Go to [Netlify](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub and select `adityashoor/Project-Part4`
   - Build settings are pre-configured in `netlify.toml`:
     - Publish directory: `frontend`
     - Build command: (none needed)

3. **Configure Environment Variable**
   - In Netlify site settings → "Environment variables"
   - Add variable:
     - Key: `API_URL`
     - Value: `https://your-backend-url/api` (replace with actual backend URL)

4. **Deploy**
   - Click "Deploy site"
   - Your frontend will be live at `https://your-site.netlify.app`

### Manual Deploy Alternative
- Zip the `frontend` folder
- Drag and drop to Netlify dashboard
- Set environment variable `API_URL` in site settings

---

## Backend Deployment (Render/Railway/Fly)

### Recommended: Render

1. **Setup MongoDB Atlas**
   - Create free cluster at [MongoDB Atlas](https://cloud.mongodb.com)
   - Get connection string (looks like: `mongodb+srv://user:pass@cluster.mongodb.net/library_db`)
   - Whitelist IP: `0.0.0.0/0` (allow all) in Network Access

2. **Deploy on Render**
   - Go to [Render](https://render.com)
   - Click "New +" → "Web Service"
   - Connect GitHub repo: `adityashoor/Project-Part4`
   - Configure:
     - Name: `library-backend`
     - Root Directory: `backend`
     - Build Command: `npm install`
     - Start Command: `npm start`
   - Environment Variables:
     - `MONGODB_URI`: (paste Atlas connection string)
     - `PORT`: `5000`
     - `JWT_SECRET`: (generate random string, e.g., `openssl rand -base64 32`)
     - `NODE_ENV`: `production`
   - Click "Create Web Service"

3. **Seed Database**
   - After deploy completes, go to Render Shell (in dashboard)
   - Run: `npm run seed`
   - Verify admin credentials: `admin@libraryhub.com / Admin@123`

4. **Get Backend URL**
   - Copy your Render service URL (e.g., `https://library-backend.onrender.com`)
   - Add `/api` to it: `https://library-backend.onrender.com/api`
   - Use this as `API_URL` in Netlify environment variable

---

## Environment Variables Summary

### Backend (.env or Render/Railway settings)
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/library_db
PORT=5000
JWT_SECRET=your-secret-key-here
NODE_ENV=production
```

### Frontend (Netlify environment variable)
```
API_URL=https://your-backend-url.onrender.com/api
```

---

## Post-Deployment Checklist

- [ ] Backend deployed and accessible
- [ ] Database seeded with admin user
- [ ] Frontend deployed on Netlify
- [ ] `API_URL` environment variable set in Netlify
- [ ] Test login with: `admin@libraryhub.com / Admin@123`
- [ ] Test book browsing
- [ ] Test borrow/return functionality

---

## Local Development Fallback

If `API_URL` is not set, frontend defaults to `http://localhost:5000/api` for local testing.

---

## Troubleshooting

### Frontend can't connect to backend
- Verify `API_URL` environment variable in Netlify
- Check backend CORS settings allow your Netlify domain
- Ensure backend is running and accessible

### Backend crashes on start
- Check `MONGODB_URI` is valid
- Verify all environment variables are set
- Check Render/Railway logs for errors

### Database connection fails
- Verify MongoDB Atlas IP whitelist includes `0.0.0.0/0`
- Check connection string format
- Ensure database user has read/write permissions
