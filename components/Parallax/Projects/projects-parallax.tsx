import { ParallaxLayer } from '@react-spring/parallax';
import Link from 'next/link';
import React from "react";
import { IconPath } from '../../../constants/icon-path';
import SvgTreeBranchGreen from '../../Shared/Svgs/svg-tree-branch-green';
import SvgOwlLookLeftHiddenTalon from '../../Shared/Svgs/owls/svg-owl-look-left-hidden-talon';
import DropdownItem from '../../Shared/UI/dropdown-item';

export default function ProjectsParallax() {
    return (
        <div>
            <ParallaxLayer offset={3.05} speed={0.05} className="opacity-40">
                <img src="/Cloud-1.svg" alt="" className="w-40 ml-20 md:ml-96 md:w-56" />
            </ParallaxLayer>
            <ParallaxLayer offset={3} speed={1} className="flex justify-center items-center">
                <div className="relative bg-white rounded-md w-80 sm:w-96 mt-4 md:mt-0 z-10">
                    <div className="bg-red rounded-t-md h-2"></div>
                    <div className="relative flex flex-col justify-center py-4 text-gray-600 px-4 sm:px-8 z-10">
                        <p className="font-display text-3xl sm:text-4xl">Projects &amp; Work</p>
                        <p className="text-sm sm:text-base">
                            Check out my{' '}
                            <Link
                                href="/work"
                                className="font-medium text-red underline underline-offset-2 transition-colors hover:text-red-600"
                            >
                                work portfolio
                            </Link>
                            , browse GitHub below, or expand a project to learn more.
                        </p>
                        <div className="w-full space-y-6 h-80 mt-5 overflow-y-auto pr-1">
                            <DropdownItem
                                iconPath={IconPath.memoryKPR}
                                title='memoryKPR'
                                url='https://www.memorykpr.com/'
                                description='Lead Full Stack Developer at memoryKPR, a digital storytelling and event photo-sharing platform. Teams, communities, and event hosts use it to collect photos and videos with QR codes and links, build Story Albums, run live slideshows, and host photo contests with no app required.'></DropdownItem>
                            <DropdownItem
                                iconPath={IconPath.myLifeCatcher}
                                title='MyLifeCatcher'
                                url='https://mylifecatcher.com/'
                                description='Lead developer and visual designer for MyLifeCatcher, an all-in-one family organization app for web, iOS, and Android. Helps busy households save recipes from anywhere, plan weekly meals, share real-time grocery lists, and capture notes with built-in helpers Margot and Liam.'></DropdownItem>
                            <DropdownItem
                                iconPath={IconPath.arGlasses}
                                title='AR for Dementia'
                                url='https://dl.acm.org/doi/10.1145/3463914.3463918'
                                description='Alongside my colleagues, I helped design an AR system called My Daily Routine (MDR) for people living with Dementia and their care partners. This was a part of my research work at the UofR and was published by ACM as a part of the ICVARS 2021 Conference, which I had the opportunity to present at virtually.'></DropdownItem>
                            <DropdownItem
                                iconPath={IconPath.urmaps}
                                iconStyle="rounded-xl"
                                title='URMaps'
                                description='Mobile maps application developed for the University of Regina. Learned and implemented classical and advanced pathfinding techniques, indoor navigation, and AR.'></DropdownItem>
                            <DropdownItem
                                iconPath={IconPath.reddit}
                                title='Reddit Redesign'
                                description='Completed a UI redesign of Reddit based on best practices in my CS280 class with a friend. This was before Reddit had released their new UI and it turns out we were extremely close to what Reddit was thinking for their updated UI.'></DropdownItem>
                        </div>
                    </div>
                </div>
                <div className="absolute w-160 h-128 sm:h-112 z-0 mb-2">
                    <div className="absolute -top-10 right-10 sm:top-auto sm:bottom-24 sm:-right-32">
                        <SvgTreeBranchGreen></SvgTreeBranchGreen>
                    </div>
                    <div className="absolute -top-20 right-28 w-24 sm:w-auto sm:top-auto sm:bottom-32 sm:right-2 sm:mb-1">
                        <SvgOwlLookLeftHiddenTalon></SvgOwlLookLeftHiddenTalon>
                    </div>
                </div>
                <Link href="/secret-gaming-room">
                    <img className="absolute -left-4 w-64 -bottom-10 sm:-bottom-16 sm:w-auto" src="/bitmoji/bitmoji-trapdoor.svg" alt="Secret gaming room" />
                </Link>
            </ParallaxLayer>
        </div>
    );
}
