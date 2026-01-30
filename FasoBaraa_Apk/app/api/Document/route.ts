import s3Client from '@/lib/backblaze/backblaze-admin';
import { Verify } from '@/lib/jose/Jose_function';
import { DeleteObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3';
import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: NextRequest) {

  const cookie = request.cookies.get("Auth")?.value;

  // const head = (await cookies()).get('Auth')?.value;

  if (!cookie) return NextResponse.json({ ok: false, error: "No Token" }, { status: 401 });

  const token = cookie ? await Verify(cookie, process.env.JWT_SECRET_KEY as string) : null;

  if (!token) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const userId = token.userId;

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: 'Aucun fichier fourni' }, { status: 400 });
    }

    // Validation manuelle (taille max 10 MB)
    if (file.size > 10 * 1024 * 1024) {
      // APILogger.warn('Fichier trop volumineux', { userId, size: file.size, maxSize: 10 * 1024 * 1024 });
      return NextResponse.json({ error: 'Fichier trop volumineux (Max 10MB)' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Generate a unique key for the file
    // Using a specific folder 'uploads/userId/' to keep things organized per user
    const key = `uploads/${userId}/${uuidv4()}-${file.name.replace(/\s+/g, '_')}`;
    // APILogger.info('Upload fichier vers Backblaze', { userId, fileName: file.name, size: file.size, key });

    const command = new PutObjectCommand({
      Bucket: process.env.B2_BUCKET_NAME || "FasoBaraa", // Fallback to FasoBaraa if env var is missing, but env var is better
      Key: key,
      Body: buffer,
      ContentType: file.type,
    });

    await s3Client.send(command);

    // Construct the public URL
    // Assumes the bucket is public or a friendly URL is configured.
    // If using native B2 URL: https://f00X.backblazeb2.com/file/<BucketName>/<Key>
    // If using S3 endpoint: https://<Endpoint>/<BucketName>/<Key> (but B2 S3 endpoint styles can vary)

    // We will construct a generic S3-style URL or use a specific B2 domain if known.
    // For B2, a common public URL format is: https://<BucketName>.<Endpoint>/<Key> OR https://f000.backblazeb2.com/file/<BucketName>/<Key>

    // Let's try to infer from env vars or use a standard structure.
    // Assuming process.env.B2_ENDPOINT looks like "s3.us-east-005.backblazeb2.com"
    const endpoint = process.env.B2_ENDPOINT || "";
    const bucketName = process.env.B2_BUCKET_NAME || "FasoBaraa";

    // Constructing a direct file URL. 
    // Note: B2 "Friendly URLs" are often enabled by default for public buckets: https://f002.backblazeb2.com/file/FasoBaraa/uploads/...
    // But determining the 'f002' part dynamically is tricky without config.
    // So we will use the S3 endpoint format if possible, or a configurable public URL base.

    let publicUrl = "";
    if (process.env.NEXT_PUBLIC_B2_PUBLIC_URL) {
      publicUrl = `${process.env.NEXT_PUBLIC_B2_PUBLIC_URL}/${key}`;
    } else {
      // Fallback: Attempt to construct standard B2 file URL
      // Warning: This "s3." replacement is a heuristic.
      // Ideally, user has a CNAME or we use the specific B2 download URL.
      const region = process.env.B2_REGION || "us-east-005"; // Default guess
      publicUrl = `https://${bucketName}.s3.${region}.backblazeb2.com/${key}`;
    }

    // APILogger.info('Upload réussi', { userId, key, url: publicUrl });

    return NextResponse.json({
      message: 'Fichier uploadé avec succès',
      key,
      url: publicUrl,
    });

  } catch (error: any) {
    // APILogger.error('Erreur upload Backblaze', error);
    return NextResponse.json({ error: 'Erreur lors de l\'upload', details: error.message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const cookie = request.cookies.get("Auth")?.value;
  if (!cookie) return NextResponse.json({ ok: false, error: "No Token" }, { status: 401 });

  const token = cookie ? await Verify(cookie, process.env.JWT_SECRET_KEY as string) : null;
  if (!token) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  // const userId = token.userId;

  try {
    const { key } = await request.json();

    if (!key) {
      return NextResponse.json({ error: 'Clé du fichier manquante' }, { status: 400 });
    }

    // TODO: Security check - Ensure the key belongs to the user
    // e.g., check if key starts with `uploads/${userId}/`
    // For now, assuming client sends correct key.

    const command = new DeleteObjectCommand({
      Bucket: process.env.B2_BUCKET_NAME || "FasoBaraa",
      Key: key,
    });

    await s3Client.send(command);

    // APILogger.info('Suppression réussie', { key });

    return NextResponse.json({ message: 'Fichier supprimé avec succès' });

  } catch (error: any) {
    // APILogger.error('Erreur suppression Backblaze', error);
    return NextResponse.json({ error: 'Erreur lors de la suppression', details: error.message }, { status: 500 });
  }
}
