export interface StorageProvider {
  name: string
  icon: string
  /** True only once a published DriveSync release can connect this service. */
  available: boolean
}

/** Single source for the provider cards and the FAQ answer. */
export const providers: StorageProvider[] = [
  { name: 'Google Drive', icon: 'google-drive.svg', available: true },
  { name: 'Dropbox', icon: 'dropbox.svg', available: false },
  { name: 'OneDrive', icon: 'onedrive.svg', available: false },
]
