const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.spoonacular.com",
        pathname: "/recipes/**",
      },
    ],
  },
};

export default nextConfig;
