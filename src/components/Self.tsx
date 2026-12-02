'use client';

import React from 'react';
import Image from 'next/image';
import { prefix } from '@/app/prefix';
import { motion } from 'framer-motion';
import { useIsSmallScreen } from '@/app/utils';

interface SelfProps {
    isReady: boolean;
    onResumeClick: () => void;
}

const Self: React.FC<SelfProps> = ({ isReady, onResumeClick }) => {
    const isSmallScreen = useIsSmallScreen();
    return (
        <div className="justify-items-center w-full lg:w-[80vw] min-h-[90vh]">
            <div className="flex flex-col md:flex-row h-[70vh] items-center justify-items-center">
                <Image
                    src={`${prefix}/profile-image.jpg`}
                    alt="Profile Photo"
                    width={500}
                    height={500}
                    priority
                    className="border-secondary border-8 rounded-full max-h-[35vh] md:max-h-[50vw] max-w-[35vh] md:max-w-[50vw] mx-4 my-4 transition-all duration-300 hover:scale-[1.05]"
                />
                <div className="flex flex-col items-center md:items-start justify-center w-full pl-2">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={ isReady ? { opacity: 1, y: 0 } : {} }
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="text-7xl md:text-8xl text-text font-bold font-italianno text-center md:text-start select-none"
                    >
                        Yu You Chen
                    </motion.h1>
                    <motion.p
                        initial={isSmallScreen? { opacity: 0, x: 40 } : { opacity: 0, y: -20 }}
                        animate={ isReady ? { opacity: 1, x: 0, y: 0 } : {}}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="text-lg md:text-xl text-text text-center font-quicksand md:text-start mt-2 md:pr-[10vw] select-none"
                    >
                        I&apos;m a computer science graduate student at USC interested in developing cool software. I enjoy tinkering with new technology to create globally relevant solutions.
                    </motion.p>
                    <p ></p>
                    <div className="flex flex-row gap-4 mt-4">
                        <button onClick={onResumeClick} className="homebutton select-none">Resume</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Self;