import { useEffect, useState } from 'react'

export interface ReleaseFile {
  name: string
  url: string
}

export interface LatestRelease {
  version: string
  url: string
  publishedAt: string
  /** Application bundle, the same for every desktop. */
  flatpak?: ReleaseFile
}

interface Asset { name: string; browser_download_url: string }

function findFile(assets: Asset[], pattern: RegExp): ReleaseFile | undefined {
  const asset = assets.find(({ name }) => pattern.test(name))
  return asset && { name: asset.name, url: asset.browser_download_url }
}

const ENDPOINT = 'https://api.github.com/repos/drivesync-org/drivesync/releases/latest'
const CACHE_KEY = 'drivesync-latest-release-files'

function readCache(): LatestRelease | null {
  try { return JSON.parse(window.sessionStorage.getItem(CACHE_KEY) ?? 'null') } catch { return null }
}

let request: Promise<LatestRelease> | undefined

/** One request per page load, shared by every component that shows the version. */
function fetchLatestRelease() {
  request ??= fetch(ENDPOINT, { headers: { Accept: 'application/vnd.github+json' } })
    .then(response => response.ok ? response.json() : Promise.reject(new Error(`GitHub API: ${response.status}`)))
    .then(data => {
      const latest: LatestRelease = {
        version: data.tag_name,
        url: data.html_url,
        publishedAt: data.published_at,
        flatpak: findFile(data.assets, /^DriveSync-.*\.flatpak$/),
      }
      try { window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(latest)) } catch { /* The version is still shown on this page. */ }
      return latest
    })
  return request
}

/**
 * Latest published release. Until GitHub answers, or when it is unavailable,
 * returns the last one seen in this tab, or null.
 */
export function useLatestRelease() {
  const [release, setRelease] = useState(readCache)
  useEffect(() => {
    let mounted = true
    fetchLatestRelease()
      .then(latest => { if (mounted) setRelease(latest) })
      .catch(() => { /* The version is optional; the releases link always works. */ })
    return () => { mounted = false }
  }, [])
  return release
}
