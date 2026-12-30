import type { MetadataRoute } from "next";
import { config } from "@/data/config";

const ROUTES = [
  "",
  "/about",
  "/experience",
  "/projects",
  "/projects/math-compass",
  "/projects/daybook",
  "/research",
  "/education",
  "/interests",
  "/library",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({ url: `${config.site}${route}`, changeFrequency: "monthly", priority: route === "" ? 1 : 0.6 }));
}
