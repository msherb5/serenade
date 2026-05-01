import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { config } from '../config.js'

export const r2 = new S3Client({
  region: 'auto',
  endpoint: `https://${config.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: config.R2_ACCESS_KEY_ID,
    secretAccessKey: config.R2_SECRET_ACCESS_KEY,
  },
})

export async function getUploadUrl(key: string, contentType: string): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: config.R2_BUCKET_NAME,
    Key: key,
    ContentType: contentType,
  })
  return getSignedUrl(r2, command, { expiresIn: 3600 })
}

export function getPublicUrl(key: string): string {
  return `${config.R2_PUBLIC_URL}/${key}`
}

export function videoKey(artistId: string, videoId: string): string {
  return `videos/${artistId}/${videoId}.mp4`
}

export function thumbnailKey(artistId: string, videoId: string): string {
  return `thumbnails/${artistId}/${videoId}.jpg`
}
