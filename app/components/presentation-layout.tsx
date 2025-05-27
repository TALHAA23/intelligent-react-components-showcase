"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import { div } from "framer-motion/client";

interface PresentationLayoutProps {
  title: string;
  subtitle: string;
  rightContent?: React.ReactNode;
  link?: string;
}

export default function PresentationLayout({
  title = "AI Elements",
  subtitle = "Modern solutions for HTML Elements",
  rightContent,
  link,
}: PresentationLayoutProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div>
      <div className="flex flex-col md:flex-row min-h-screen bg-gradient-to-br from-background to-background/90">
        {/* Left Side - Details */}
        <Link
          to="/"
          className=" absolute top-0 left-0 m-2 text-blue-500 text-sm hover:underline"
        >
          Home
        </Link>
        <motion.div
          className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="max-w-md">
            <div className="inline-block mb-4 px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              Intelligent React Components Demo
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
              {title}
            </h1>
            <h2 className="text-xl md:text-2xl text-muted-foreground mb-6">
              {subtitle}
            </h2>
            <div className="flex items-center space-x-4">
              <Link
                to={link || "https://talha23-irc-docs.vercel.app/"}
                target="_blank"
                className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
              >
                Documentation
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Centered Content */}
        <motion.div
          className="w-full md:w-1/2 flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="w-full h-full flex items-center justify-center">
            {rightContent ? (
              rightContent
            ) : (
              <div className="relative w-full aspect-square bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl flex items-center justify-center shadow-xl">
                <div className="absolute  inset-0 rounded-xl bg-grid-white/10 [mask-image:linear-gradient(0deg,#fff,rgba(255,255,255,0.6))] z-0" />
                <h1 className="text-4xl font-bold text-center">
                  Your Component Here
                </h1>
              </div>
            )}
          </div>
        </motion.div>
      </div>
      <div className="others"></div>
    </div>
  );
}
