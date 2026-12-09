// The forms call the same-origin path /api/... (NEXT_PUBLIC_API_URL=/api). This rewrite forwards
// those calls to the existing SkillBridge backend, so the browser never needs CORS access to it.
const BACKEND_URL = (process.env.BACKEND_URL || "http://localhost:5000").replace(/\/$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${BACKEND_URL}/api/:path*` }];
  },
};

export default nextConfig;
