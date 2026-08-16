import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';

export type PillNavItem = {
    label: string;
    href: string;
    ariaLabel?: string;
    onClick?: () => void;
};

interface PillNavProps {
    logo?: string;
    logoAlt?: string;
    items: PillNavItem[];
    activeHref?: string;
    className?: string;
    ease?: string;
    baseColor?: string;
    pillColor?: string;
    hoveredPillTextColor?: string;
    pillTextColor?: string;
    initialLoadAnimation?: boolean;
}

const PillNav: React.FC<PillNavProps> = ({
    logo,
    logoAlt = 'Nila Foods',
    items,
    activeHref,
    className = '',
    ease = 'power2.out',
    baseColor = '#111216',
    pillColor = 'rgba(25, 28, 27, 0.88)',
    hoveredPillTextColor = '#acff9f',
    pillTextColor = '#e8ebe8',
    initialLoadAnimation = true,
}) => {
    const [mobileOpen, setMobileOpen] = useState(false);

    const circleRefs = useRef<Array<HTMLSpanElement | null>>([]);
    const timelines = useRef<Array<gsap.core.Timeline | null>>([]);
    const navRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const setup = () => {
            circleRefs.current.forEach((circle, index) => {
                if (!circle?.parentElement) return;

                const pill = circle.parentElement as HTMLElement;
                const rect = pill.getBoundingClientRect();

                const width = rect.width;
                const height = rect.height;

                const radius =
                    ((width * width) / 4 + height * height) /
                    (2 * height);

                const diameter = Math.ceil(radius * 2) + 2;

                const delta =
                    Math.ceil(
                        radius -
                        Math.sqrt(
                            Math.max(
                                0,
                                radius * radius - (width * width) / 4
                            )
                        )
                    ) + 1;

                circle.style.width = `${diameter}px`;
                circle.style.height = `${diameter}px`;
                circle.style.bottom = `-${delta}px`;

                gsap.set(circle, {
                    xPercent: -50,
                    scale: 0,
                    transformOrigin: `50% ${diameter - delta}px`,
                });

                const label = pill.querySelector<HTMLElement>(
                    '.pill-label'
                );

                const hoverLabel =
                    pill.querySelector<HTMLElement>(
                        '.pill-label-hover'
                    );

                if (label) {
                    gsap.set(label, { y: 0 });
                }

                if (hoverLabel) {
                    gsap.set(hoverLabel, {
                        y: height + 10,
                        opacity: 0,
                    });
                }

                timelines.current[index]?.kill();

                const tl = gsap.timeline({
                    paused: true,
                });

                tl.to(
                    circle,
                    {
                        scale: 1.15,
                        duration: 0.45,
                        ease,
                    },
                    0
                );

                if (label) {
                    tl.to(
                        label,
                        {
                            y: -(height + 6),
                            duration: 0.45,
                            ease,
                        },
                        0
                    );
                }

                if (hoverLabel) {
                    tl.to(
                        hoverLabel,
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.45,
                            ease,
                        },
                        0
                    );
                }

                timelines.current[index] = tl;
            });
        };

        setup();

        window.addEventListener('resize', setup);

        return () => {
            window.removeEventListener('resize', setup);
            timelines.current.forEach((tl) => tl?.kill());
        };
    }, [items, ease]);

    useEffect(() => {
        if (!initialLoadAnimation || !navRef.current) return;

        gsap.fromTo(
            navRef.current,
            {
                opacity: 0,
                y: -15,
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease,
            }
        );
    }, [initialLoadAnimation, ease]);

    const handleEnter = (index: number) => {
        timelines.current[index]?.play();
    };

    const handleLeave = (index: number) => {
        timelines.current[index]?.reverse();
    };

    const isExternal = (href: string) =>
        href.startsWith('http') ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:');

    return (
        <div
            ref={navRef}
            className={`
        fixed
        top-5
        left-1/2
        -translate-x-1/2
        z-[1000]
        w-[calc(100%-32px)]
        max-w-[980px]
        ${className}
      `}
        >
            <nav
                className="
          w-full
          h-[52px]
          flex
          items-center
          gap-5
          rounded-full
          border
          border-white/[0.12]
          px-2
          shadow-[0_8px_35px_rgba(0,0,0,0.35)]
          backdrop-blur-xl
        "
                style={{
                    background: pillColor,
                }}
            >
                {/* LOGO */}
                <Link
                    to="/"
                    className="
  h-[44px]
  px-4
  pr-7
  rounded-full
  flex
  items-center
  gap-2
  shrink-0
  no-underline
"
                    style={{
                        color: '#ffffff',
                    }}
                >
                    {logo ? (
                        <img
                            src={logo}
                            alt={logoAlt}
                            className="w-9 h-9 object-contain"
                        />
                    ) : (
                        <span
                            className="
                w-9
                h-9
                rounded-full
                flex
                items-center
                justify-center
                text-lg
              "
                            style={{
                                background: '#acff9f',
                                color: '#111216',
                            }}
                        >
                            🌿
                        </span>
                    )}

                    <span
                        className="
              hidden
              sm:block
              text-[15px]
              font-semibold
              tracking-tight
              whitespace-nowrap
            "
                    >
                        Nila Foods
                    </span>
                </Link>

                {/* DESKTOP NAV */}
                <div className="hidden md:flex flex-1 h-full">
                    <ul className="list-none flex items-center gap-1 w-full h-full m-0 p-0">
                        {items.map((item, index) => {
                            const active = activeHref === item.href;

                            const content = (
                                <>
                                    <span
                                        ref={(el) => {
                                            circleRefs.current[index] = el;
                                        }}
                                        className="
                      absolute
                      left-1/2
                      bottom-0
                      rounded-full
                      pointer-events-none
                      z-[1]
                    "
                                        style={{
                                            background: '#acff9f',
                                        }}
                                    />

                                    <span className="relative z-[2]">
                                        <span className="pill-label block">
                                            {item.label}
                                        </span>

                                        <span
                                            className="
                        pill-label-hover
                        absolute
                        left-0
                        top-0
                        block
                      "
                                            style={{
                                                color: hoveredPillTextColor,
                                            }}
                                        >
                                            {item.label}
                                        </span>
                                    </span>

                                    {active && (
                                        <span
                                            className="
                        absolute
                        bottom-[3px]
                        left-1/2
                        -translate-x-1/2
                        w-1
                        h-1
                        rounded-full
                        z-[4]
                      "
                                            style={{
                                                background: '#acff9f',
                                            }}
                                        />
                                    )}
                                </>
                            );

                            const className = `
                relative
                overflow-hidden
                flex-1
                h-[42px]
                px-4
                rounded-full
                flex
                items-center
                justify-center
                no-underline
                text-[13px]
                font-medium
                tracking-wide
                uppercase
                whitespace-nowrap
              `;

                            return (
                                <li
                                    key={item.href}
                                    className="flex-1 h-full flex items-center"
                                >
                                    {isExternal(item.href) ? (
                                        <a
                                            href={item.href}
                                            className={className}
                                            style={{
                                                background: active
                                                    ? 'rgba(172,255,159,0.12)'
                                                    : 'transparent',
                                                color: pillTextColor,
                                            }}
                                            onClick={(event) => { if (item.onClick) { event.preventDefault(); item.onClick(); } }}
                                            onMouseEnter={() =>
                                                handleEnter(index)
                                            }
                                            onMouseLeave={() =>
                                                handleLeave(index)
                                            }
                                        >
                                            {content}
                                        </a>
                                    ) : (
                                        <Link
                                            to={item.href}
                                            className={className}
                                            style={{
                                                background: active
                                                    ? 'rgba(172,255,159,0.12)'
                                                    : 'transparent',
                                                color: pillTextColor,
                                            }}
                                            onClick={(event) => { if (item.onClick) { event.preventDefault(); item.onClick(); } }}
                                            onMouseEnter={() =>
                                                handleEnter(index)
                                            }
                                            onMouseLeave={() =>
                                                handleLeave(index)
                                            }
                                        >
                                            {content}
                                        </Link>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* MOBILE BUTTON */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="
            md:hidden
            ml-auto
            w-11
            h-11
            rounded-full
            border
            border-white/10
            flex
            items-center
            justify-center
            text-white
            bg-white/5
            cursor-pointer
          "
                    aria-label="Toggle menu"
                >
                    <span className="text-xl">
                        {mobileOpen ? '×' : '☰'}
                    </span>
                </button>
            </nav>

            {/* MOBILE MENU */}
            {mobileOpen && (
                <div
                    className="
            md:hidden
            mt-2
            rounded-3xl
            border
            border-white/10
            p-2
            shadow-2xl
            backdrop-blur-xl
          "
                    style={{
                        background: baseColor,
                    }}
                >
                    {items.map((item) => (
                        <Link
                            key={item.href}
                            to={item.href}
                            onClick={(event) => { setMobileOpen(false); if (item.onClick) { event.preventDefault(); item.onClick(); } }}
                            className="
                block
                px-5
                py-3
                rounded-full
                no-underline
                text-sm
                font-medium
              "
                            style={{
                                color:
                                    activeHref === item.href
                                        ? '#acff9f'
                                        : '#ffffff',
                            }}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PillNav;
