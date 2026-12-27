import {
  CLOUDINARY_GALLERY_LIST_URL,
  buildCloudinaryImageUrl,
} from "@/lib/cloudinary";
import { CollectionLink } from "@/components/collection-link";
import { MasonryGallery } from "@/components/masonry-gallery";
import { profile } from "@/data/profile";
import { getMasonryColumns } from "@/lib/utils";

interface CloudinaryResource {
  public_id: string;
  version: number;
  format: string;
  width: number;
  height: number;
  type: string;
  created_at: string;
}

interface CloudinaryResponse {
  resources: CloudinaryResource[];
  updated_at: string;
}

export const revalidate = 86400;

const buildCloudinaryURL = (
  resource: CloudinaryResource,
  transformation: string
): string => {
  return buildCloudinaryImageUrl(
    resource.version,
    resource.public_id,
    resource.format,
    transformation
  );
};

async function getGalleryData(): Promise<CloudinaryResource[]> {
  const response = await fetch(CLOUDINARY_GALLERY_LIST_URL, {
    next: { revalidate: 86400 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch gallery data");
  }

  const data: CloudinaryResponse = await response.json();
  return data.resources;
}

export default async function GalleryPage() {
  const galleryData = await getGalleryData();

  const getLoaderURL = (resource: CloudinaryResource) =>
    buildCloudinaryURL(resource, "c_thumb,w_10");

  const getThumbnailURL = (resource: CloudinaryResource) =>
    buildCloudinaryURL(resource, "c_thumb,w_420");

  const getFullURL = (resource: CloudinaryResource) =>
    buildCloudinaryURL(resource, "");

  const images = galleryData.map((resource) => ({
    id: resource.public_id,
    loaderUrl: getLoaderURL(resource),
    thumbnailUrl: getThumbnailURL(resource),
    fullUrl: getFullURL(resource),
    alt: resource.public_id.slice(11),
    width: resource.width,
    height: resource.height,
  }));

  return (
    <>
      <header className="flex flex-col items-start justify-between gap-8 pb-2 pt-14 md:flex-row md:items-end md:pt-[88px]">
        <div>
          <div className="klabel mb-[22px]">A running visual diary</div>
          <h1 className="font-serif text-[46px] leading-[0.95] md:text-[72px]">
            Gallery
          </h1>
        </div>
        <p className="max-w-[340px] text-[15px] leading-[1.8] text-ink/85">
          A running collection of travel, mountains and moments — framed as they
          happened.
        </p>
      </header>

      <div className="pt-14">
        <MasonryGallery
          images={images}
          columnClasses={getMasonryColumns({ sm: 1, md: 2, lg: 3 })}
          withCaptions
        />
      </div>
      <CollectionLink href={profile.instagramUrl}>More on Instagram</CollectionLink>
    </>
  );
}

