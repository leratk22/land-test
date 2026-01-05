"use client";

import { ChevronDown } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";
import { UntitledLogo } from "@/components/foundations/logo/untitledui-logo";
import { DropdownMenuSimple } from "@/components/marketing/header-navigation/dropdown-header-navigation";
import { Button as AriaButton, Dialog as AriaDialog, DialogTrigger as AriaDialogTrigger, Popover as AriaPopover } from "react-aria-components";
import { useRef, useState } from "react";
import { cx } from "@/utils/cx";
import Image from "next/image";
import { RatingStars } from "@/components/foundations/rating-stars";

const headerNavItems = [
    { label: "Home", href: "/" },
    { 
        label: "Products", 
        href: "/products", 
        menu: <DropdownMenuSimple /> 
    },
    { 
        label: "Resources", 
        href: "/resources", 
        menu: <DropdownMenuSimple /> 
    },
    { label: "Pricing", href: "/pricing" },
];

export const HomeScreen = () => {
    const headerRef = useRef<HTMLElement>(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="flex min-h-screen flex-col bg-[#F9FAFB]">
            {/* Header Navigation */}
            <header
                ref={headerRef}
                className="relative flex h-20 w-full items-center justify-center"
            >
                <div className="flex size-full max-w-[1440px] flex-1 items-center px-4 md:px-8">
                    <div className="flex w-full items-center justify-between gap-4">
                        <div className="flex flex-1 items-center gap-5 md:gap-10">
                            <UntitledLogo className="h-8" />

                            {/* Desktop navigation */}
                            <nav className="hidden md:block">
                                <ul className="flex items-center gap-8">
                                    {headerNavItems.map((navItem) => (
                                        <li key={navItem.label}>
                                            {navItem.menu ? (
                                                <AriaDialogTrigger>
                                                    <AriaButton className="flex cursor-pointer items-center gap-2 rounded-lg px-1.5 py-1 text-md font-semibold text-[#475467] outline-focus-ring transition duration-100 ease-linear hover:text-[#475467]/80 focus-visible:outline-2 focus-visible:outline-offset-2">
                                                        <span className="px-0.5">{navItem.label}</span>
                                                        <ChevronDown className="size-5 stroke-[2.625px] text-[#475467] transition duration-100 ease-linear in-aria-expanded:-rotate-180" />
                                                    </AriaButton>

                                                    <AriaPopover
                                                        className={({ isEntering, isExiting }) =>
                                                            cx(
                                                                "hidden origin-top will-change-transform md:block",
                                                                isEntering && "duration-200 ease-out animate-in fade-in slide-in-from-top-1",
                                                                isExiting && "duration-150 ease-in animate-out fade-out slide-out-to-top-1",
                                                            )
                                                        }
                                                        offset={8}
                                                        containerPadding={0}
                                                    >
                                                        <AriaDialog className="mx-auto origin-top outline-hidden">
                                                            {navItem.menu}
                                                        </AriaDialog>
                                                    </AriaPopover>
                                                </AriaDialogTrigger>
                                            ) : (
                                                <a
                                                    href={navItem.href}
                                                    className="flex cursor-pointer items-center gap-0.5 rounded-lg px-1.5 py-1 text-md font-semibold text-[#475467] outline-focus-ring transition duration-100 ease-linear hover:text-[#475467]/80 focus:outline-offset-2 focus-visible:outline-2"
                                                >
                                                    <span className="px-0.5">{navItem.label}</span>
                                                </a>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </div>

                        <div className="hidden items-center gap-3 md:flex">
                            <Button color="tertiary" size="lg">
                                Log in
                            </Button>
                            <Button color="primary" size="lg">
                                Sign up
                            </Button>
                        </div>

                        {/* Mobile menu button */}
                        <AriaDialogTrigger isOpen={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                            <AriaButton
                                aria-label="Toggle navigation menu"
                                className={({ isFocusVisible, isHovered }) =>
                                    cx(
                                        "group ml-auto cursor-pointer rounded-lg p-2 md:hidden",
                                        isHovered && "bg-primary_hover",
                                        isFocusVisible && "outline-2 outline-offset-2 outline-focus-ring",
                                    )
                                }
                            >
                                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                    <path
                                        className={cx("text-[#475467]", isMobileMenuOpen ? "block" : "hidden")}
                                        d="M18 6L6 18M6 6L18 18"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        className={cx("text-[#475467]", isMobileMenuOpen ? "hidden" : "block")}
                                        d="M3 12H21M3 6H21M3 18H21"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </AriaButton>
                            <AriaPopover
                                triggerRef={headerRef}
                                className="h-[calc(100vh-80px)] scrollbar-hide w-full overflow-y-auto shadow-lg md:hidden"
                                offset={0}
                                crossOffset={20}
                                containerPadding={0}
                                placement="bottom left"
                            >
                                <AriaDialog className="outline-hidden">
                                    <nav className="w-full bg-white shadow-lg">
                                        <ul className="flex flex-col gap-0.5 py-5">
                                            {headerNavItems.map((navItem) => (
                                                <li key={navItem.label}>
                                                    <a
                                                        href={navItem.href}
                                                        className="flex items-center justify-between px-4 py-3 text-md font-semibold text-[#475467] hover:bg-primary_hover"
                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                    >
                                                        {navItem.label}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="flex flex-col gap-3 border-t border-secondary px-4 py-6">
                                            <Button size="lg" className="w-full">
                                                Sign up
                                            </Button>
                                            <Button color="secondary" size="lg" className="w-full">
                                                Log in
                                            </Button>
                                        </div>
                                    </nav>
                                </AriaDialog>
                            </AriaPopover>
                        </AriaDialogTrigger>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative flex flex-col items-center gap-16 px-8 py-8 pb-24">
                <div className="relative z-10 flex w-full max-w-[1440px] flex-col items-center gap-12 rounded-3xl bg-[var(--color-warning-800)] px-8 py-24 pb-48">
                    {/* Heading and supporting text */}
                    <div className="flex w-full max-w-[768px] flex-col items-center gap-6">
                        <h1 
                            className="w-full text-center text-4xl font-semibold tracking-[-0.02em] md:text-[72px] lg:text-[72px]"
                            style={{
                                color: 'var(--background-color-active)',
                                fontSize: '72px',
                                lineHeight: '90px'
                            }}
                        >
                            We design physical that create more happy in the world
                        </h1>
                        <p className="w-full text-center text-lg font-normal leading-[1.5em] text-[#E9D7FE] md:text-xl">
                            — We're a full-service interior design agency who specialise in simple, useful and beautiful solutions for any space.
                        </p>
                    </div>

                    {/* Email capture */}
                    <div className="flex w-full flex-col gap-4 md:flex-row">
                        <div className="flex flex-1 flex-col gap-1.5">
                            <Input
                                size="md"
                                placeholder="Enter your email"
                                className="w-full"
                            />
                            <p className="text-sm font-normal leading-[1.43em] text-[#E9D7FE]">
                                We care about your data in our privacy policy.
                            </p>
                        </div>
                        <Button color="primary" size="xl" className="w-full md:w-auto">
                            Get started
                        </Button>
                    </div>
                </div>

                {/* Content with mockup */}
                <div className="relative z-20 flex w-full max-w-[1440px] -mt-24 items-center justify-center md:-mt-32 lg:-mt-24">
                    {/* Decorative line patterns - left */}
                    <svg
                        className="pointer-events-none absolute left-[-210px] top-[-280px] hidden opacity-30 lg:block"
                        width="298"
                        height="408"
                        viewBox="0 0 298 408"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {/* Wave pattern lines */}
                        {Array.from({ length: 15 }).map((_, i) => {
                            const x = 8 + i * 20;
                            const y1 = 1 + (i % 3) * 2;
                            const y2 = 13 + (i % 3) * 2;
                            return (
                                <path
                                    key={`left-${i}`}
                                    d={`M${x} ${y1}L${x + 4} ${y2}`}
                                    stroke="#9E77ED"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                />
                            );
                        })}
                    </svg>

                    {/* Decorative line patterns - right */}
                    <svg
                        className="pointer-events-none absolute right-[-210px] top-[48px] hidden opacity-30 lg:block"
                        width="298"
                        height="408"
                        viewBox="0 0 298 408"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {/* Wave pattern lines */}
                        {Array.from({ length: 15 }).map((_, i) => {
                            const x = 8 + i * 20;
                            const y1 = 1 + (i % 3) * 2;
                            const y2 = 13 + (i % 3) * 2;
                            return (
                                <path
                                    key={`right-${i}`}
                                    d={`M${x} ${y1}L${x + 4} ${y2}`}
                                    stroke="#9E77ED"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                />
                            );
                        })}
                    </svg>

                    {/* Screen mockup */}
                    <div className="relative">
                        {/* Shadow */}
                        <div className="absolute left-7 top-0 hidden h-[512px] w-[712px] rounded-lg bg-black/14 shadow-[0px_32px_64px_-12px_rgba(16,24,40,0.14)] lg:block" />
                        
                        {/* Mockup frame */}
                        <div className="relative h-[256px] w-full overflow-hidden rounded-[10px] border-4 border-white/50 bg-white shadow-3xl md:h-[384px] md:border-8 lg:h-[512px] lg:w-[768px]">
                            <Image
                                src="/screen-mockup.png"
                                alt="Screen mockup"
                                width={768}
                                height={512}
                                className="h-full w-full object-cover"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonial Section */}
            <section className="flex w-full flex-col items-center bg-white py-16 md:py-24">
                <div className="flex w-full max-w-[1440px] flex-col items-center px-8">
                    <div className="flex w-full max-w-[1200px] flex-col items-center gap-24 md:flex-row md:items-center md:justify-center">
                        {/* Image */}
                        <div className="relative h-[328px] w-[328px] flex-shrink-0 overflow-hidden rounded-[16px]">
                            <Image
                                src="/screen-mockup.png"
                                alt="Candice Wu"
                                width={328}
                                height={328}
                                className="h-full w-full object-cover"
                            />
                        </div>

                        {/* Quote and Attribution */}
                        <div className="flex flex-1 flex-col items-start gap-8">
                            <div className="flex flex-col items-start gap-6">
                                {/* Stars */}
                                <RatingStars rating={5} stars={5} className="gap-1" />

                                {/* Quote */}
                                <blockquote className="text-left text-xl font-normal leading-[1.5em] text-[#101828] md:text-2xl">
                                    Untitled really understood the paired-back aesthetic that we were looking for. We couldn't be happier with our new offices.
                                </blockquote>
                            </div>

                            {/* Attribution */}
                            <div className="flex flex-col items-start gap-1">
                                <div className="text-left text-lg font-semibold text-[#101828]">
                                    — Candice Wu
                                </div>
                                <div className="text-left text-base font-normal text-[#475467]">
                                    Head of Design, Layers
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};
