import axios from "axios";
import { useQuery } from "@tanstack/react-query";

// An unset REACT_APP_BACKEND_URL used to produce "undefined/api/..." and break every
// request. Falling back to the current origin is the right default behind a reverse
// proxy that forwards /api to the backend.
const BASE = (process.env.REACT_APP_BACKEND_URL || "").replace(/\/+$/, "");
export const API = `${BASE}/api`;

// The API runs on Render's free plan, which sleeps after ~15 min idle and takes
// 30-60 s to wake. A 20 s timeout aborted the first request mid-wake-up and left
// pages stuck on "Loading…" or empty, so allow a full cold start.
const http = axios.create({ baseURL: API, timeout: 90000 });

// Start waking the API the moment the bundle loads, in parallel with the page
// rendering, so the first data request finds it already starting up.
http.get("/health").catch(() => {});

const get = (path) => http.get(path).then((r) => r.data);

export const useServices = () =>
  useQuery({ queryKey: ["services"], queryFn: () => get("/services") });

export const useService = (slug) =>
  useQuery({ queryKey: ["service", slug], queryFn: () => get(`/services/${slug}`), enabled: !!slug });

export const useIndustries = () =>
  useQuery({ queryKey: ["industries"], queryFn: () => get("/industries") });

export const useIndustry = (slug) =>
  useQuery({ queryKey: ["industry", slug], queryFn: () => get(`/industries/${slug}`), enabled: !!slug });

export const useCaseStudies = () =>
  useQuery({ queryKey: ["case-studies"], queryFn: () => get("/case-studies") });

export const useCaseStudy = (slug) =>
  useQuery({ queryKey: ["case-study", slug], queryFn: () => get(`/case-studies/${slug}`), enabled: !!slug });

export const useProducts = () =>
  useQuery({ queryKey: ["products"], queryFn: () => get("/products") });

export const useProduct = (slug) =>
  useQuery({ queryKey: ["product", slug], queryFn: () => get(`/products/${slug}`), enabled: !!slug });

export const useGrowth = () =>
  useQuery({ queryKey: ["growth"], queryFn: () => get("/growth") });

export const usePosts = () =>
  useQuery({ queryKey: ["posts"], queryFn: () => get("/posts") });

export const usePost = (slug) =>
  useQuery({ queryKey: ["post", slug], queryFn: () => get(`/posts/${slug}`), enabled: !!slug });

export const useFaqs = () =>
  useQuery({ queryKey: ["faqs"], queryFn: () => get("/faqs") });

export const useTestimonials = () =>
  useQuery({ queryKey: ["testimonials"], queryFn: () => get("/testimonials") });

export const submitContact = (payload) =>
  http.post("/contact", payload).then((r) => r.data);
