import { useEffect, useRef } from "react";

function LeaveWebsite({
    open,
    onCancel,
    onContinue,
    imageSrc,
}) {
    const dialogRef = useRef(null);

    useEffect(() => {
        if (!open) return;

        const dialog = dialogRef.current;
        if (dialog && !dialog.open) dialog.showModal();

        // Kunci scroll halaman
        const html = document.documentElement;
        const { body } = document;
        const prevHtmlOverflow = html.style.overflow;
        const prevBodyOverflow = body.style.overflow;
        const prevPaddingRight = body.style.paddingRight;

        // Ganti lebar scrollbar dengan padding supaya layout tidak geser
        const scrollbarWidth = window.innerWidth - html.clientWidth;
        if (scrollbarWidth > 0) {
            const currentPadding = parseFloat(getComputedStyle(body).paddingRight) || 0;
            body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
        }

        html.style.overflow = "hidden";
        body.style.overflow = "hidden";

        // Kembalikan seperti semula saat modal ditutup
        return () => {
            html.style.overflow = prevHtmlOverflow;
            body.style.overflow = prevBodyOverflow;
            body.style.paddingRight = prevPaddingRight;
        };
    }, [open]);

    if (!open) return null;

    const button =
        "h-11 w-full max-w-sm rounded sm:flex-1 border-2 font-semibold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400";

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="leave-title"
            onCancel={(e) => {
                e.preventDefault();
                onCancel();
            }}
            onClick={(e) => {
                if (e.target === dialogRef.current) onCancel();
            }}
            className="m-auto w-11/12 max-w-3xl rounded-lg bg-white p-0 text-neutral-800 backdrop:bg-black/70"
        >
            {/* Isi modal tetap bisa di-scroll kalau layarnya pendek */}
            <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain rounded-lg p-4 sm:p-6">
                <div className="relative mt-14 rounded-lg bg-amber-50 px-4 pb-6 pt-24 text-center">
                    <img
                        src={`${process.env.PUBLIC_URL}/leaveFooter.png`}
                        alt="pokemon"
                        className="absolute -top-10 left-1/2 h-32 w-32 -translate-x-1/2 object-contain"
                    />
                    <h2
                        id="leave-title"
                        className="text-2xl font-bold text-amber-900 sm:text-4xl"
                    >
                        Leave Pokémon.com?
                    </h2>
                </div>

                <div className="px-2 py-8 text-center sm:px-12 sm:py-12">
                    <h3 className="mb-6 text-xl font-bold leading-snug sm:text-2xl">
                        You are about to leave a site operated by The Pokémon Company International, Inc.
                    </h3>
                    <p className="text-base leading-snug sm:text-lg">
                        We are not responsible for the content of linked sites operated by third
                        parties. Their privacy policies and security practices may differ from our
                        standards.
                    </p>
                </div>

                <div className="flex flex-col items-center justify-center gap-3 border-t border-neutral-200 pt-6 sm:flex-row sm:gap-6">
                    <button
                        type="button"
                        onClick={onCancel}
                        className={`${button} border-neutral-500 bg-white text-neutral-500 hover:bg-neutral-100`}
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={onContinue}
                        className={`${button} border-blue-600 bg-blue-600 text-white hover:bg-blue-700`}
                    >
                        Continue
                    </button>
                </div>
            </div>
        </dialog>
    );
}

export default LeaveWebsite;