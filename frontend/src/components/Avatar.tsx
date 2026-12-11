const sizeClasses = {
    small: "h-10 w-10 text-base",
    medium: "h-12 w-12 text-lg",
    large: "h-14 w-14 text-xl",
};

function Avatar({ name, size }: { name: string; size: "small" | "medium" | "large" }) {
    return (
        <div
            className={`${sizeClasses[size]} flex shrink-0 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-violet-600 font-bold text-white`}
        >
            {name.charAt(0).toUpperCase()}
        </div>
    );
}

export default Avatar;