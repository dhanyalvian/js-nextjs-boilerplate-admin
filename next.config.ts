import type { NextConfig } from "next"

const cdnArr = (process.env.NEXT_PUBLIC_CONFIG_IMAGE_REMOTE ?? "").split("|").filter(Boolean)
const cdnArrUrl = cdnArr.map((url) => (new URL(url)))

const nextConfig: NextConfig = {
  output: "standalone",
  allowedDevOrigins: [
    "192.168.*.*",
    "10.*.*.*",
    "172.*.*.*",
    "*.local",
  ],
  images: {
    remotePatterns: cdnArrUrl,
  },
}

export default nextConfig
