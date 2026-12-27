import Link from "next/link";
import ScrollReveal from "../Animations/ScrollReveal";
import SanitizedContent from "../Courses/SanitizedContent";

const HeroContent = ({ data }) => {
    return (
        <section className="relative w-full flex justify-center bg-transparent p-0 md:p-6 md:min-h-screen">
            <div className="relative pt-21 md:pt-0 w-full max-w-[1600px] min-h-[700px] md:min-h-0 md:h-auto md:aspect-video lg:max-h-[850px] overflow-hidden rounded-none md:rounded-[4rem] shadow-2xl bg-black transform-gpu translate-z-0">
                {/* Background Video */}
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-60 animate-video-zoom-out"
                >
                    <source src="/ivtc_campus.webm" type="video/webm" />
                </video>

                {/* Overlays */}
                <div className="absolute inset-0 bg-black/60 pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-black/80 to-transparent pointer-events-none" />

                <div className="relative z-10 flex flex-col items-center justify-center text-center h-full min-h-[calc(700px-5.25rem)] pb-10 md:min-h-0 md:pb-0 px-6 md:px-16 max-w-7xl mx-auto">
                    <div className="mb-6 flex items-center justify-center gap-4 opacity-0 animate-hero-fade-up [animation-delay:200ms]">
                        <span className="w-8 md:w-16 h-[3px] bg-linear-to-r from-transparent to-blue-500"></span>
                        <span className="text-[11px] md:text-xs font-medium text-slate-200 tracking-wider">
                            {data?.tagline || "IVTC Campus Sri Lanka"}
                        </span>
                        <span className="w-8 md:w-16 h-[3px] bg-linear-to-l from-transparent to-blue-500"></span>
                    </div>
                    <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] font-semibold text-white leading-[1.08] max-w-6xl tracking-[-0.02em] first-letter:uppercase opacity-0 animate-hero-fade-up [animation-delay:400ms]">
                        {data?.title || "Empower Your Digital Future."}
                    </h1>
                    <SanitizedContent 
                        className="mt-6 text-sm sm:text-base md:text-lg text-slate-300 font-normal max-w-5xl leading-relaxed opacity-0 animate-hero-fade-up [animation-delay:600ms]
                            [&_p]:mb-3 [&_p:last-child]:mb-0
                            [&_strong]:font-semibold [&_strong]:text-white
                            [&_em]:italic
                            [&_ul]:list-disc [&_ul]:ml-5 [&_ul]:mb-2
                            [&_ol]:list-decimal [&_ol]:ml-5 [&_ol]:mb-2
                            [&_li]:mb-1
                            [&_blockquote]:border-l-4 [&_blockquote]:border-indigo-500 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:my-4
                            [&_blockquote_p]:block [&_blockquote_p]:mb-2
                            [&_blockquote_footer]:block [&_blockquote_footer]:mt-3 [&_blockquote_footer]:text-sm [&_blockquote_footer]:text-slate-400
                            [&_br]:block [&_br]:content-[''] [&_br]:mt-1"
                        html={data?.description || "Master the digital landscape with Sri Lanka's leading campus for A/L ICT, Higher National Diplomas, and Global Degree Pathways. Your journey to technical excellence starts here."}
                    />
                    <div className="mt-8 md:mt-12 opacity-0 animate-hero-fade-up [animation-delay:800ms] flex justify-center">
                        <Link prefetch={false}
                            href={data?.cta_link || "/#registration"}
                            className="group relative h-12 px-12 bg-[#002147] text-white text-base md:text-lg font-medium rounded-3xl hover:bg-[#003366] transition-all shadow-lg flex items-center justify-center w-fit"
                        >
                            {data?.cta_text || "Start Learning"}
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroContent;
