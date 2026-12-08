import ImageKit from "imagekit";

let _imagekit: ImageKit | null = null;

function getImageKitClient(): ImageKit {
  if (_imagekit) return _imagekit;

  const publicKey = process.env.IMAGEKIT_PUBLIC_KEY;
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT;

  if (!publicKey || !privateKey || !urlEndpoint) {
    throw new Error(
      "ImageKit configuration error: IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, and IMAGEKIT_URL_ENDPOINT must be set."
    );
  }

  _imagekit = new ImageKit({
    publicKey,
    privateKey,
    urlEndpoint,
  });
  return _imagekit;
}

export async function uploadToImageKit(
  file: Buffer | string,
  folder: string,
  fileName: string
) {
  const client = getImageKitClient();
  const rootFolder = process.env.IMAGEKIT_FOLDER || "MyProject";
  const cleanFolder = `/${rootFolder}/${folder}`.replace(/\/+/g, "/");

  return client.upload({
    file,
    fileName,
    folder: cleanFolder,
  });
}

export async function deleteFromImageKit(fileId: string) {
  const client = getImageKitClient();
  return client.deleteFile(fileId);
}
