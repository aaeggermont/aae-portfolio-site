import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CardMedia from "@mui/material/CardMedia";
import Box from "@mui/material/Box";
import { CardActionArea } from "@mui/material";
import { useRouter } from "next/navigation";
import { breakpointMediaQuery } from "@/lib/responsive/breakpoints";
import "./Project.scss";

export type ProjectProps = {
  index: number;
  projectId: number;

  // legacy (old React app)
  projectLink: string;
  projectType?: "pdf" | "page" | "external" | string;

  // new Next app routing
  projectLinkV2?: string;
  projectTypeV2?: "pdf" | "page" | "external" | string;

  similarProjects: string[] | Record<string, unknown>;
  skills: string;
  title: string;
  description: string;
  thumbnailImg: string;
  latestProject?: boolean;
};

type Props = {
  data: ProjectProps;
  onOpenPdf?: (url: string, title?: string) => void;
};

const cardSize = {
  width: { xs: 320, sm: 320, md: 276 },
  height: { xs: 226, sm: 226, md: 195 },
  // Same proportions as the 276×195 card, stretched to the desktop column.
  [breakpointMediaQuery.desktopUp]: {
    width: "100%",
    height: "auto",
    aspectRatio: "276 / 195",
  },
} as const;

/** Desktop flip is CSS :hover. Click-to-toggle is only for touch, where hover never fires. */
const HOVER_FLIP_QUERY = "(hover: hover) and (pointer: fine)";

function canHoverFlip() {
  return window.matchMedia(HOVER_FLIP_QUERY).matches;
}

/** Absolute PDF URL, or null when the stored link is a page path rather than a file. */
function resolvePdfUrl(link: string) {
  try {
    const url = new URL(link, window.location.origin);
    if (!url.pathname.toLowerCase().endsWith(".pdf")) return null;
    return url.href;
  } catch {
    return null;
  }
}

export default function Project({ data, onOpenPdf }: Props) {
  const { title, thumbnailImg, description, skills, projectType } = data;

  const router = useRouter();
  const [isFlipped, setIsFlipped] = React.useState(false);

  const handleToggleFlip = () => {
    if (canHoverFlip()) return;
    setIsFlipped((v) => !v);
  };
  const handleUnflip = () => setIsFlipped(false);

  const isExternal = (href: string) => /^https?:\/\//i.test(href);

   const handleAction = (e: React.MouseEvent) => {
    e.stopPropagation(); // don’t flip when activating

    // ✅ Prefer V2 fields for the new Next SSR site
    const type = data.projectTypeV2 ?? data.projectType ?? "page";
    const link = data.projectLinkV2 ?? data.projectLink;

    if (!link) return;

    // ✅ PDF opens modal. Ignore legacy paths like "mywork/projects/project-7",
    // which are not files and make the viewer request a 404.
    if (type === "pdf") {
      const pdfUrl = resolvePdfUrl(link);
      if (pdfUrl) onOpenPdf?.(pdfUrl, title);
      return;
    }

    // ✅ External opens new tab
    if (type === "external" || isExternal(link)) {
      window.open(link, "_blank", "noopener,noreferrer");
      return;
    }

    // ✅ Internal Next route (this will push "/work/automatic-seater-assignments")
    router.push(link);
  };


  return (
    <div
      className={`flip-card-container ${isFlipped ? "isFlipped" : ""}`}
      onClick={handleToggleFlip}
      onMouseLeave={() => {
        if (canHoverFlip()) handleUnflip();
      }}
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleToggleFlip();
        }
        if (e.key === "Escape") handleUnflip();
      }}
    >
      <div className="flip-card-inner">
        {/* FRONT */}
        <div className="flip-card-front">
          <Card
            sx={{
              ...cardSize,
              p: 0,
              position: "relative",
              overflow: "hidden",
              borderRadius: 2,
            }}
          >
            <CardMedia
              component="img"
              image={thumbnailImg}
              alt={title}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />

            <Box
              sx={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "rgba(0, 0, 0, 0.2)",
                color: "white",
                p: 1.25,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: { xs: "1rem", lg: "1.1rem" },
                  fontWeight: 500,
                  textAlign: "center",
                  textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)",
                  m: 0,
                }}
              >
                {title}
              </Typography>
            </Box>
          </Card>
        </div>

        {/* BACK */}
        <div className="flip-card-back">
          <Card
            sx={{
              ...cardSize,
              p: 0,
              display: "flex",
              flexDirection: "column",
              backgroundColor: "rgba(0, 0, 0, 0.05)",
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <CardActionArea
              sx={{
                flex: 1,
                minHeight: 0,
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "stretch",
                justifyContent: "center",
              }}
              onClick={handleAction}
            >
              <CardContent
                sx={{
                  p: 2,
                  width: "100%",
                  maxHeight: "100%",
                  flex: "0 1 auto",
                  overflowY: "auto",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: { xs: "0.95rem", lg: "1rem" },
                    fontWeight: 500,
                  }}
                  gutterBottom
                  variant="h5"
                  component="div"
                >
                  {title}
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: { xs: "0.75rem", lg: "0.8rem" },
                    fontWeight: 400,
                  }}
                  variant="body2"
                  color="text.secondary"
                >
                  {description}
                </Typography>

                <Typography
                  sx={{
                    pt: 1,
                    mt: 0.5,
                    fontWeight: 800,
                    fontSize: { xs: "0.75rem", lg: "0.8rem" },
                    fontFamily: "'Poppins', sans-serif",
                  }}
                  variant="body2"
                  color="text.secondary"
                >
                  {skills}
                </Typography>

                <Typography sx={{ mt: 1 }} variant="caption" color="text.secondary">
                  {projectType === "pdf" ? "Open PDF" : "Open project"}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </div>
      </div>
    </div>
  );
}
