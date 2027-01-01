import { describe, expect, it } from 'vitest'
import { MAX_IMAGE_BYTES, MAX_VIDEO_BYTES, validatePortalFile, validatePortalFileList } from './files'

describe('portal file checks', () => {
  it('accepts photos and videos the weekly intake allows', () => {
    expect(validatePortalFile({ name: 'counter.JPG', type: 'image/jpeg', size: 1200 }).ok).toBe(true)
    expect(validatePortalFile({ name: 'phone.heic', type: '', size: 2000 })).toMatchObject({ ok: true, mime: 'image/heic', kind: 'image' })
    expect(validatePortalFile({ name: 'clip.mov', type: 'video/quicktime', size: 5000 })).toMatchObject({ ok: true, kind: 'video' })
    expect(validatePortalFile({ name: 'clip.mp4', type: 'application/octet-stream', size: 5000 }).ok).toBe(true)
  })

  it('rejects other types, empty files, and files over the limit', () => {
    expect(validatePortalFile({ name: 'notes.pdf', type: 'application/pdf', size: 100 }).ok).toBe(false)
    expect(validatePortalFile({ name: 'photo.jpg.exe', type: 'image/jpeg', size: 100 }).ok).toBe(false)
    expect(validatePortalFile({ name: 'photo.jpg', type: 'text/html', size: 100 }).ok).toBe(false)
    expect(validatePortalFile({ name: 'photo.jpg', type: 'image/jpeg', size: 0 }).ok).toBe(false)
    expect(validatePortalFile({ name: 'photo.jpg', type: 'image/jpeg', size: MAX_IMAGE_BYTES + 1 }).ok).toBe(false)
    expect(validatePortalFile({ name: 'clip.mp4', type: 'video/mp4', size: MAX_VIDEO_BYTES + 1 }).ok).toBe(false)
  })

  it('caps a week at 12 files and requires one', () => {
    expect(validatePortalFileList([], 0)).toMatchObject({ ok: false })
    expect(validatePortalFileList([], 1)).toEqual({ ok: true })
    const one = { name: 'a.jpg', type: 'image/jpeg', size: 10 }
    expect(validatePortalFileList(Array.from({ length: 12 }, () => one), 1)).toMatchObject({ ok: false })
    expect(validatePortalFileList(Array.from({ length: 12 }, () => one), 0)).toEqual({ ok: true })
  })
})
