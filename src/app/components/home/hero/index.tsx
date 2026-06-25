"use client";
import Image from "next/image"
import Link from "next/link";
import { useState } from "react";
import { BackgroundBeams } from "../../ui/BackgroundBeams";
import { TextGenerateEffect } from "../../ui/text-generate-effect";

const HeroSection = () => {
    const [copied, setCopied] = useState(false);
    const command = "Contact us";

    const handleCopy = () => {
        navigator.clipboard.writeText(command).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    const words = `We are providing a modern, minimal, and highly customizable portfolio, project showcase, and another that help you to build your own personal website.`;
    return (

        <section>

            <div className="relative bg-[radial-gradient(46.36%_160.26%_at_51.22%_81.69%,rgba(15,126,217,0.06)_0%,rgba(15,126,217,0)_100%),radial-gradient(18.4%_45.73%_at_11.57%_64.01%,rgba(217,15,15,0.05)_0%,rgba(217,15,15,0)_100%),radial-gradient(19.91%_49.47%_at_100.75%_35.35%,rgba(123,236,170,0.1)_0%,rgba(123,236,170,0)_100%)] pt-20">
                <div>
                    <div className="container">
                        <div className="flex flex-col gap-2 sm:gap-4 text-center items-center justify-center py-12 sm:py-20">
                            <h1>Open Sites is more than CV</h1>
                            <TextGenerateEffect words={words} />
                            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 py-3">
                                    <Image src="./images/opensites.gif" alt="Open Sites" width={120} height={120}  unoptimized/>
                            </div>
                        </div>
                    </div>
                </div>
                <BackgroundBeams />
            </div>
        </section>
    )
}

export default HeroSection