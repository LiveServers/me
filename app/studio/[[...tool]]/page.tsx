import Studio from "./studio";
export const metadata = { robots: { index: false, follow: false } };
export default function Page() {
  return process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ? (
    <Studio />
  ) : (
    <p>Configure NEXT_PUBLIC_SANITY_PROJECT_ID to open Studio.</p>
  );
}
