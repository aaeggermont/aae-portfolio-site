// app/mywork/MyWorkPage.tsx
"use client";

import React, { useEffect, useState } from "react";
import { useSetAtom } from "jotai";

import styles from "./mywork.module.scss";
import { layoutState } from "@/app/(public)/layout-state";
import Image from "next/image";
import { backgroundFloatImages } from "./background-float-images";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import Project, { type ProjectProps } from "./Project";
import { db } from "@/firebase";
import PdfModal from "@/lib/pdf/PdfModal";
import Typewriter from "typewriter-effect";
import AOS from "aos";
import { MyWorkPageData } from "./data/mywork-data";
import ContactMe from "@/app/home/contact-me";

const FLOAT_COUNT = 14;

function MyWorkTitleTypewriter() {
  return (
    <Typewriter
      options={{
        strings: MyWorkPageData.pageTitle,
        autoStart: true,
        loop: false,
        deleteSpeed: 50,
      }}
    />
  );
}

type FloaterConfig = {
  img: any;
  top: string;
  left: string;
  size: string;
  delay: string;
  duration: string;
};

type ProjectDoc = {
  id: string;
  data: ProjectProps;
};

export default function MyWorkPageView() {
  const setLayoutState = useSetAtom(layoutState);
  const [floaters, setFloaters] = useState<FloaterConfig[]>([]);
  const [projects, setProjects] = useState<ProjectDoc[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // ✅ PDF viewer modal state
  const [pdfOpen, setPdfOpen] = useState(false);
  const [activePdfUrl, setActivePdfUrl] = useState<string | null>(null);
  const [activePdfTitle, setActivePdfTitle] = useState<string | undefined>(undefined);

  const openPdf = (url: string, title?: string) => {
    setActivePdfUrl(url);
    setActivePdfTitle(title);
    setPdfOpen(true);
  };

  const closePdf = () => {
    setPdfOpen(false);
    setActivePdfUrl(null);
    setActivePdfTitle(undefined);
  };

  // floating bg images
  useEffect(() => {
    setLayoutState({ isFullWidth: true });
    return () => setLayoutState({ isFullWidth: false });
  }, [setLayoutState]);

  useEffect(() => {
    const generated: FloaterConfig[] = Array.from({ length: FLOAT_COUNT }).map(() => {
      const img =
        backgroundFloatImages[Math.floor(Math.random() * backgroundFloatImages.length)];

      return {
        img,
        top: `${Math.random() * 90}%`,
        left: `${Math.random() * 90}%`,
        size: `${40 + Math.random() * 120}px`,
        delay: `${Math.random() * 5}s`,
        duration: `${10 + Math.random() * 10}s`,
      };
    });

    setFloaters(generated);
  }, []);

  // Firestore subscription
  useEffect(() => {
    const entriesQuery = query(
      collection(db, "projects_data"),
      orderBy("index", "asc")
    );

    const unsubscribe = onSnapshot(
      entriesQuery,
      (snapshot) => {
        const mapped: ProjectDoc[] = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          data: docSnap.data() as ProjectProps,
        }));

        setProjects(mapped);
        setIsLoading(false);
        setHasError(false);
        setError(null);
      },
      (err) => {
        console.error(err);
        setIsLoading(false);
        setHasError(true);
        setError(err as Error);
      }
    );

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      AOS.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [projects, isLoading, hasError]);

  return (
    <section className={styles.myWorkSection} id="my-work">
      <div className={styles.myWorkPage}>
        {/* Decorative floating images */}
        <div className={styles.floatLayer}>
          {floaters.map((f, i) => (
            <Image
              key={i}
              src={f.img}
              alt=""
              aria-hidden="true"
              className={styles.floatImg}
              width={150}
              height={150}
              style={{
                top: f.top,
                left: f.left,
                width: f.size,
                height: "auto",
                animationDelay: f.delay,
                animationDuration: f.duration,
              }}
            />
          ))}
        </div>

        <div className={styles.content}>
          
          <p className={styles.eyebrow} data-aos="fade-up" data-aos-duration="1000">
            Portfolio
          </p>
          <h2
            className={styles.heading}
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            <MyWorkTitleTypewriter />
          </h2>

          <div
            className={styles.summarySection}
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-duration="1000"
          >
            <span className={styles.summarySectionText}>
              I build and contribute to end-to-end applications using technologies such as
              Angular, React, Node.js, and iOS, bridging UX design and engineering to
              deliver polished, scalable user experiences. I apply user-centered design
              methodologies—including Design Thinking, Human-Centered Design, and Human-
              Computer Interaction—while also leveraging AI/ML product development practices
              to create intelligent interfaces, improve decision-making workflows, and
              introduce meaningful automation.
            </span>
          </div>

          {/* simple error/loading handling */}
          {hasError && (
            <p
              className={styles.errorText}
              data-aos="fade-up"
              data-aos-duration="700"
            >
              Something went wrong loading projects. Please try again later.
            </p>
          )}

          {isLoading && !hasError && (
            <p
              className={styles.loadingText}
              data-aos="fade-up"
              data-aos-duration="700"
            >
              Loading projects…
            </p>
          )}

          {!isLoading && !hasError && (
            <div className={styles.portfolioProjectsContainer}>
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  data-aos="fade-up"
                  data-aos-duration="700"
                  data-aos-delay={String(Math.min(index * 80, 400))}
                >
                  <Project
                    data={project.data}
                    onOpenPdf={(url, title) => openPdf(url, title)}
                  />
                </div>
              ))}
            </div>
          )}

          {/* ✅ Render the modal once (outside the list) */}
          <PdfModal
            open={pdfOpen}
            onClose={closePdf}
            fileUrl={activePdfUrl}
            title={activePdfTitle}
          />
        </div>
      </div>
      <ContactMe />
    </section>
  );
}
