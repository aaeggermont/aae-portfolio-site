"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  type User,
} from "firebase/auth";
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

import { auth, db } from "@/firebase";
import { DCL_COLORS, dclType } from "../typography";

type PreviewAccessCardProps = {
  projectId: number;
  projectKey: string;
  caseStudyHref?: string;
};

type AccessRequestDoc = {
  projectId: number;
  projectKey: string;
  uid: string;
  email?: string | null;
  displayName?: string | null;
  status: "pending" | "approved" | "rejected";
  createdAt: unknown;
};

function requestId(projectKey: string, uid: string) {
  return `${projectKey}_${uid}`;
}

export default function PreviewAccessCard({
  projectId,
  projectKey,
  caseStudyHref = "/work/dcl-revenue-management/case-study",
}: PreviewAccessCardProps) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [reqStatus, setReqStatus] = useState<AccessRequestDoc["status"] | null>(null);
  const [accessCode, setAccessCode] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setMsg(null);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!user) {
      setReqStatus(null);
      return;
    }

    const reqRef = doc(db, "access_requests", requestId(projectKey, user.uid));
    void (async () => {
      const snap = await getDoc(reqRef);
      if (!snap.exists()) {
        setReqStatus(null);
        return;
      }
      const data = snap.data() as AccessRequestDoc;
      setReqStatus(data.status);
    })();
  }, [projectKey, user]);

  async function mintSessionCookie(nextUser: User) {
    const idToken = await nextUser.getIdToken(true);
    const res = await fetch("/api/auth/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken }),
      credentials: "include",
    });

    if (!res.ok) {
      throw new Error("Unable to create authenticated session.");
    }
  }

  const handleGoogle = async () => {
    setAuthBusy(true);
    setMsg(null);
    try {
      const cred = await signInWithPopup(auth, new GoogleAuthProvider());
      await mintSessionCookie(cred.user);
      setUser(cred.user);
      setMsg("Signed in successfully. You can now request access.");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Google sign-in failed.";
      setMsg(message);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleRequestAccess = async () => {
    setMsg(null);
    if (!user) {
      setMsg("Please sign in with Google before requesting access.");
      return;
    }

    const reqRef = doc(db, "access_requests", requestId(projectKey, user.uid));
    const snap = await getDoc(reqRef);
    if (snap.exists()) {
      const data = snap.data() as AccessRequestDoc;
      setReqStatus(data.status);
      setMsg("You already have a request on file.");
      return;
    }

    const payload: AccessRequestDoc = {
      projectId,
      projectKey,
      uid: user.uid,
      email: user.email ?? null,
      displayName: user.displayName ?? null,
      status: "pending",
      createdAt: serverTimestamp(),
    };
    await setDoc(reqRef, payload, { merge: true });
    setReqStatus("pending");
    setMsg("Access request submitted.");
  };

  const handleRedeemAccessCode = async () => {
    setAuthBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/access/redeem-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ projectKey, code: accessCode }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      if (!res.ok || !data?.ok) {
        setMsg("Could not redeem access code. Please verify and try again.");
        return;
      }
      setAccessCode("");
      setMsg("Access code accepted. You can open the protected case study.");
      router.push(caseStudyHref);
    } catch {
      setMsg("Could not redeem access code. Please verify and try again.");
    } finally {
      setAuthBusy(false);
    }
  };

  return (
    <Paper
      sx={{
        width: "100%",
        maxWidth: 800,
        px: { xs: 2, md: 2.5 },
        pt: { xs: 2, md: 2.5 },
        pb: { xs: 2, md: 2.5 },
        borderRadius: "12px",
        border: "1px solid #d7e8f3",
        backgroundColor: DCL_COLORS.cardBackground,
      }}
    >
      <Stack spacing={2}>
        <Box sx={{ color: DCL_COLORS.oceanBlue, lineHeight: 0.8 }}>
          <LockOutlinedIcon sx={{ fontSize: 18 }} />
        </Box>

        <Typography
          component="h3"
          sx={dclType.accessHeading}
        >
          Explore the Full Case Study
        </Typography>

        <Typography
          sx={dclType.accessDescription}
        >
          Discover the research findings, design decisions, technical architecture,
          and evolution of the revenue management experience.
        </Typography>

        <Typography
          sx={{ ...dclType.accessDescription, color: DCL_COLORS.secondaryText }}
        >
          Access to the detailed case study is restricted to authorized visitors.
        </Typography>

        <Button
          component={Link}
          href={caseStudyHref}
          variant="text"
          sx={{
            alignSelf: "flex-start",
            px: 0,
            minHeight: "auto",
            textTransform: "none",
            ...dclType.buttonLabel,
            color: DCL_COLORS.primaryNavy,
            textDecoration: "underline",
            textUnderlineOffset: "2px",
          }}
        >
          Open full case study
        </Button>

        <Button
          variant="contained"
          onClick={handleRequestAccess}
          disabled={authBusy || reqStatus === "pending" || reqStatus === "approved"}
          sx={{
            minHeight: 46,
            borderRadius: "8px",
            textTransform: "none",
            ...dclType.buttonLabel,
            color: "#ffffff",
            backgroundColor: DCL_COLORS.oceanBlue,
            boxShadow: "none",
            "&:hover": { backgroundColor: "#076a95", boxShadow: "none" },
          }}
        >
          {reqStatus === "pending"
            ? "Request sent"
            : reqStatus === "approved"
              ? "Request approved"
              : "Request access"}
        </Button>

        <Button
          variant="outlined"
          onClick={handleGoogle}
          disabled={authBusy}
          sx={{
            minHeight: 46,
            borderRadius: "8px",
            textTransform: "none",
            ...dclType.buttonLabel,
            color: DCL_COLORS.primaryNavy,
            borderColor: "#9ec5dd",
            backgroundColor: "rgba(255,255,255,0.55)",
            "&:hover": { borderColor: "#8ebad5", backgroundColor: "rgba(255,255,255,0.8)" },
          }}
        >
          <Box component="span" sx={{ color: "#2f7de1", fontWeight: 700, mr: 0.9 }}>
            G
          </Box>
          Sign in with Google
        </Button>

        <Box
          sx={{
            mt: 0.75,
            px: 1.5,
            py: 1.75,
            borderRadius: "8px",
            backgroundColor: "rgba(255,255,255,0.45)",
            textAlign: "left",
          }}
        >
          <Typography
            sx={{ ...dclType.accessDescription, color: DCL_COLORS.oceanBlue, mb: 1.25 }}
          >
            Already have an access code?
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
            <TextField
              label="Access code"
              value={accessCode}
              onChange={(e) =>
                setAccessCode(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              inputProps={{
                inputMode: "numeric",
                pattern: "[0-9]*",
                maxLength: 6,
                autoComplete: "one-time-code",
              }}
              placeholder="6-digit code"
              sx={{
                flex: 1,
                backgroundColor: "#fff",
                borderRadius: 1,
                "& .MuiInputBase-input": {
                  fontFamily: 'var(--font-inter), "Inter", Helvetica, sans-serif',
                  fontSize: "1rem",
                  fontWeight: 400,
                  lineHeight: 1.5,
                  color: DCL_COLORS.primaryNavy,
                },
                "& .MuiInputLabel-root": {
                  fontFamily: 'var(--font-inter), "Inter", Helvetica, sans-serif',
                  fontSize: { xs: "0.875rem", md: "0.9375rem" },
                  fontWeight: 400,
                  lineHeight: 1.5,
                },
              }}
            />
            <Button
              variant="outlined"
              onClick={handleRedeemAccessCode}
              disabled={authBusy || accessCode.length !== 6}
              sx={{
                minHeight: 46,
                whiteSpace: "nowrap",
                backgroundColor: "#fff",
                textTransform: "none",
                ...dclType.buttonLabel,
              }}
            >
              Enter code
            </Button>
          </Stack>
        </Box>

        {msg ? (
          <Box>
            <Typography
              variant="body2"
              color={
                msg.toLowerCase().includes("failed") || msg.toLowerCase().includes("could not")
                  ? "error"
                  : "text.secondary"
              }
            >
              {msg}
            </Typography>
          </Box>
        ) : null}
      </Stack>
    </Paper>
  );
}
