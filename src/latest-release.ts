import { useEffect, useState } from 'react'

export interface LatestRelease {
  version: string
  url: string
  publishedAt: string
}

const ENDPOINT = 'https://api.github.com/repos/drivesync-org/drivesync/releases/latest'
const CACHE_KEY = 'drivesync-latest-release'

function readCache(): LatestRelease | null {
  try { return JSON.parse(window.sessionStorage.getItem(CACHE_KEY) ?? 'null') } catch { return null }
}

/** Latest published release, or null while loading and when GitHub is unavailable. */
export function useLatestRelease() {
  const [release, setRelease] = useState(readCache)
  useEffect(() => {
    if (release) return
    const controller = new AbortController()
    fetch(ENDPOINT, { headers: { Accept: 'application/vnd.github+json' }, signal: controller.signal })
      .then(response => response.ok ? response.json() : Promise.reject(new Error(`GitHub API: ${response.status}`)))
      .then(data => {
        const latest: LatestRelease = { version: data.tag_name, url: data.html_url, publishedAt: data.published_at }
        setRelease(latest)
        // One request per browsing session keeps visitors under the anonymous API limit.
        try { window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(latest)) } catch { /* The version is still shown on this page. */ }
      })
      .catch(() => { /* The version is optional; the releases link always works. */ })
    return () => controller.abort()
  }, [release])
  return release
}
