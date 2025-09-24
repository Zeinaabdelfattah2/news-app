// src/services/api.js
const API_KEY = 'fa8f0e29aaac422daa4d8f0f3eab87bf';
const BASE_URL = 'https://newsapi.org/v2';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TTL_MS = 15 * 60 * 1000;

function getCache(key) {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const { ts, data } = JSON.parse(raw);
    if (Date.now() - ts > TTL_MS) return null;
    return data;
  } catch { return null; }
}

function setCache(key, data) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
  } catch {}
}

async function requestWithThrottle(url, { signal } = {}, tries = 3) {
  await sleep(1200);
  const res = await fetch(url, { signal });
  if (res.status === 429 && tries > 0) {
    await sleep(2000 * (4 - tries));
    return requestWithThrottle(url, { signal }, tries - 1);
  }
  if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
  const data = await res.json();
  if (data.status === 'error') throw new Error(data.message);
  return data;
}

export const getTopHeadlinesByCountry = (code, page = 1, { signal } = {}) => {
  const key = `top_${code}_${page}`;
  const cached = getCache(key);
  if (cached) return Promise.resolve(cached);

  const url = `${BASE_URL}/top-headlines?country=${code}&page=${page}&pageSize=12&apiKey=${API_KEY}`;
  return requestWithThrottle(url, { signal }).then((d) => {
    setCache(key, d);
    return d;
  });
};

export const searchArticles = (query, page = 1, { signal } = {}) => {
  const key = `search_${query}_${page}`;
  const cached = getCache(key);
  if (cached) return Promise.resolve(cached);

  const url = `${BASE_URL}/everything?q=${encodeURIComponent(query)}&page=${page}&pageSize=12&sortBy=publishedAt&apiKey=${API_KEY}`;
  return requestWithThrottle(url, { signal }).then((d) => {
    setCache(key, d);
    return d;
  });
};