
import { X } from "lucide-react";

function Modal({
    isOpen,
    onClose,
    title,
    children,
    size = "max-w-lg",
}) {
    // Don't render the modal when it is closed.
    if (!isOpen) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={onClose}
        >
            {/* Modal container */}
            <div
                className={`w-full ${size} max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl`}
                onClick={(event) => event.stopPropagation()}
            >
                {/* Modal header */}
                <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
                    <h2 className="text-lg font-bold text-slate-800">
                        {title}
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
                        aria-label="Close modal"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Modal body */}
                <div className="p-6">
                    {children}
                </div>
            </div>
        </div>
    );
}

export default Modal;
