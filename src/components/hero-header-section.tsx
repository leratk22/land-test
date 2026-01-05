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

export const HeroHeaderSection = () => {
    const headerRef = useRef<HTMLElement>(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="flex min-h-screen w-full flex-col bg-white">
            {/* Header Navigation */}
            <div className="stretch h-20 relative z-[1]">
                <header
                    ref={headerRef}
                    className="absolute w-full top-0 right-0 left-0 h-20 flex flex-col items-center justify-center"
                >
                    <div className="w-full flex items-center justify-between px-8 box-border gap-5 max-w-full">
                        <div className="flex items-center gap-10">
                            <UntitledLogo className="h-8 w-[142px]" />

                            {/* Desktop navigation */}
                            <nav className="hidden md:flex items-center gap-8">
                                {headerNavItems.map((navItem) => (
                                    <div key={navItem.label}>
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
                                    </div>
                                ))}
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
                </header>
            </div>

            {/* Hero Section */}
            <section className="stretch flex flex-col items-center py-8 pb-24 z-0 text-center text-[72px] text-white">
                <div className="w-full flex flex-col items-center px-8 box-border max-w-full">
                    <div className="stretch rounded-3xl bg-[#53389E] flex flex-col items-center px-8 py-24 pb-48 gap-12">
                        {/* Heading and supporting text */}
                        <div className="w-full flex flex-col items-center gap-6 max-w-[768px]">
                            <h1 className="stretch relative tracking-[-0.02em] leading-[90px] font-semibold text-4xl md:text-5xl lg:text-[72px]">
                                We design physical experiences that create more happy in the world
                            </h1>
                            <p className="stretch relative text-xl leading-[30px] text-[#E9D7FE]">
                                — We're a full-service interior design agency who specialise in simple, useful and beautiful solutions for any space.
                            </p>
                        </div>

                        {/* Email capture */}
                        <div className="w-full flex items-start gap-4 max-w-[480px] text-left text-base text-[#667085]">
                            <div className="flex-1 flex flex-col items-start gap-1.5">
                                <Input
                                    size="md"
                                    placeholder="Enter your email"
                                    className="w-full"
                                />
                                <p className="stretch relative text-sm leading-5 text-[#E9D7FE]">
                                    We care about your data in our{" "}
                                    <span className="underline">privacy policy</span>.
                                </p>
                            </div>
                            <Button color="primary" size="xl">
                                Get started
                            </Button>
                        </div>
                    </div>

                    {/* Content with mockup and decorative patterns */}
                    <div className="stretch h-[396px] relative text-left text-lg text-[#101828]">
                        {/* Decorative line patterns - left */}
                        <div className="absolute top-[-280px] left-[-210px] w-[298px] h-[408px] opacity-30 flex-shrink-0">
                            {/* Simplified decorative pattern - using SVG */}
                            <svg
                                width="298"
                                height="408"
                                viewBox="0 0 298 408"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-full h-full"
                            >
                                {/* Wave pattern lines - simplified version */}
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
                        </div>

                        {/* Decorative line patterns - right */}
                        <div className="absolute top-[48px] right-[-64px] w-[298px] h-[408px] opacity-30 flex-shrink-0">
                            <svg
                                width="298"
                                height="408"
                                viewBox="0 0 298 408"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-full h-full"
                            >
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
                        </div>

                        {/* Screen mockup */}
                        <div className="absolute top-[-96px] left-[calc(50%-400px)] w-[800px] h-[492px] flex-shrink-0">
                            {/* Main card with chart */}
                            <div className="absolute top-0 left-0 shadow-[0px_24px_48px_-12px_rgba(16,24,40,0.18)] rounded-xl bg-white border border-[#E4E7EC] box-border w-[800px] h-[460px] overflow-hidden flex flex-col items-center p-8 flex-shrink-0">
                                <div className="stretch relative leading-7 font-semibold text-lg text-[#101828]">
                                    Users over time
                                </div>
                                <div className="stretch flex-1 relative text-center text-xs text-[#475467]">
                                    {/* Chart placeholder - using the mockup image */}
                                    <div className="absolute h-full w-full top-0 right-0 bottom-0 left-0 flex items-start">
                                        <div className="stretch flex-1 flex flex-col items-start relative">
                                            {/* Simplified chart representation */}
                                            <div className="stretch flex-1 flex flex-col items-start justify-between gap-3 z-0">
                                                {/* Y-axis lines */}
                                                {Array.from({ length: 6 }).map((_, i) => (
                                                    <div key={i} className="stretch h-[22px] flex items-center">
                                                        <div className="h-px flex-1 relative border-t border-[#F2F4F7] box-border" />
                                                    </div>
                                                ))}
                                            </div>
                                            {/* X-axis */}
                                            <div className="stretch flex items-center justify-between px-6 gap-5 z-[1]">
                                                {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month) => (
                                                    <div key={month} className="relative leading-[18px] text-xs">
                                                        {month}
                                                    </div>
                                                ))}
                                            </div>
                                            {/* Chart data area - using mockup image */}
                                            <div className="w-full h-[calc(100%-28px)] absolute m-0 top-0 right-0 bottom-[28px] left-0 z-[2]">
                                                <Image
                                                    src="/screen-mockup.png"
                                                    alt="Chart data visualization"
                                                    width={736}
                                                    height={294}
                                                    className="absolute h-[calc(100%-46px)] w-full top-[46px] right-0 bottom-0 left-0 max-w-full overflow-hidden object-cover"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Activity gauge card */}
                            <div className="absolute top-[220px] left-[624px] backdrop-blur-[8px] rounded-[136px] bg-white/90 overflow-hidden flex flex-col items-center p-4 flex-shrink-0 text-center text-sm text-[#475467]">
                                <div className="flex items-start">
                                    <div className="h-[240px] w-[240px] relative">
                                        {/* Gauge rings placeholder */}
                                        <div className="absolute top-[calc(50%-112px)] left-[calc(50%-112px)] w-[224px] h-[224px] overflow-hidden flex items-center justify-center">
                                            <div className="w-full h-full bg-gradient-to-br from-purple-200 to-purple-400 rounded-full opacity-20" />
                                        </div>
                                        <div className="absolute top-[calc(50%-92px)] left-[calc(50%-92px)] w-[184px] h-[184px] overflow-hidden flex items-center justify-center">
                                            <div className="w-full h-full bg-gradient-to-br from-purple-300 to-purple-500 rounded-full opacity-30" />
                                        </div>
                                        <div className="absolute top-[calc(50%-72px)] left-[calc(50%-72px)] w-[144px] h-[144px] overflow-hidden flex items-center justify-center">
                                            <div className="w-full h-full bg-gradient-to-br from-purple-400 to-purple-600 rounded-full opacity-40" />
                                        </div>
                                        <div className="absolute top-[calc(50%-31px)] left-[calc(50%-41.5px)] leading-5 font-medium">
                                            Active users
                                        </div>
                                        <div className="absolute top-[calc(50%-9px)] left-[calc(50%-41px)] text-[30px] leading-[38px] font-semibold text-[#101828]">
                                            1,000
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

