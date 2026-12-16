export const PORTAL_BUCKET = 'client-content'

export const MAX_PORTAL_FILES = 12
export const MAX_IMAGE_BYTES = 25 * 1024 * 1024
export const MAX_VIDEO_BYTES = 200 * 1024 * 1024

const IMAGE_EXT = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  heic: 'image/heic',
  heif: 'image/heif',
} as const

const VIDEO_EXT = {
  mp4: 'video/mp4',
  mov: 'video/quicktime',
} as const

const ACCEPTED_TYPES: Record<string, readonly string[]> = {
  jpg: ['image/jpeg', 'image/jpg', 'image/pjpeg'],
  jpeg: ['image/jpeg', 'image/jpg', 'image/pjpeg'],
  png: ['image/png'],
  heic: ['image/heic', 'image/heif', 'image/heic-sequence'],
  heif: ['image/heif', 'image/heic'],
  mp4: ['video/mp4'],
  mov: ['video/quicktime', 'video/mp4'],
}

export type PortalFileKind = 'image' | 'video'

export type PortalFileInput = {
  name: string
  type: string
  size: number
}

export type PortalFileOk = {
  ok: true
  ext: string
  mime: string
  kind: PortalFileKind
}

export type PortalFileResult = PortalFileOk | { ok: false; error: string }

export function portalFileExtension(name: string): string {
  const base = name.trim().split(/[/\\]/).pop() ?? ''
  const dot = base.lastIndexOf('.')
  if (dot <= 0 || dot === base.length - 1) return ''
  return base.slice(dot + 1).toLowerCase()
}

export function validatePortalFile(input: PortalFileInput): PortalFileResult {
  const ext = portalFileExtension(input.name)
  const imageMime = IMAGE_EXT[ext as keyof typeof IMAGE_EXT]
  const videoMime = VIDEO_EXT[ext as keyof typeof VIDEO_EXT]
  const mime = imageMime ?? videoMime
  if (!mime) {
    return { ok: false, error: 'Use a JPG, PNG, HEIC, MP4, or MOV file.' }
  }

  const kind: PortalFileKind = videoMime ? 'video' : 'image'
  if (!Number.isFinite(input.size) || input.size <= 0) {
    return { ok: false, error: 'That file looks empty.' }
  }
  const max = kind === 'video' ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES
  if (input.size > max) {
    return {
      ok: false,
      error: kind === 'video' ? 'Videos must be 200 MB or smaller.' : 'Photos must be 25 MB or smaller.',
    }
  }

  const declared = input.type.trim().toLowerCase()
  const allowed = ACCEPTED_TYPES[ext] ?? []
  if (declared && declared !== 'application/octet-stream' && !allowed.includes(declared)) {
    return { ok: false, error: 'That file type does not match its extension.' }
  }

  return { ok: true, ext, mime, kind }
}

export function validatePortalFileList(files: PortalFileInput[], alreadyStored = 0): { ok: true } | { ok: false; error: string } {
  if (alreadyStored + files.length > MAX_PORTAL_FILES) {
    return { ok: false, error: `You can send up to ${MAX_PORTAL_FILES} files each week.` }
  }
  if (alreadyStored + files.length < 1) {
    return { ok: false, error: 'Add at least one photo or video.' }
  }
  for (const file of files) {
    const checked = validatePortalFile(file)
    if (!checked.ok) return checked
  }
  return { ok: true }
}
