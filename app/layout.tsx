import "@fontsource-variable/geist";
import "@fontsource-variable/inter";
import "./style.css";
import "./polish.css";
const title = "Ankit Kishor | Software Engineer",
  description =
    "Backend engineering, cloud infrastructure and deployment automation. Explore Ankit’s work with AWS, Azure, FastAPI and Express.";
export const metadata = {
  metadataBase: new URL("https://ankitkishor.netlify.app"),
  title,
  description,
  icons: { icon: "/ak.svg" },
  openGraph: {
    title,
    description,
    type: "website",
    images: [
      {
        url: "/portfolio.jpg",
        width: 1200,
        height: 630,
        alt: "Ankit Kishor, Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/portfolio.jpg"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
