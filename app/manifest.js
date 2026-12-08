export default function manifest() {
  return {
    name: "Unbeatable Gym & Fitness Centre",
    short_name: "Unbeatable Gym",
    description:
      "Unisex AC fitness centre rated 4.9/5 in Anna Nagar, Madurai (625020). Strength training, cardio conditioning, and personal coaching.",
    start_url: "/",
    display: "standalone",
    background_color: "#090b0d",
    theme_color: "#090b0d",
    icons: [
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "48x48 32x32 16x16",
        type: "image/x-icon",
      },
    ],
  };
}
