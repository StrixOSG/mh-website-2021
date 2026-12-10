import React from "react";
import Image from 'next/image';

interface IconProps {
    iconPath: string;
    width?: number;
    height?: number;
    toolTip?: string;
}

export default function Icon({ iconPath, width = 30, height = 30, toolTip = '' }: IconProps) {
    return (
        <div
            className="group relative p-3 flex justify-center items-center"
            title={toolTip || undefined}
        >
            <Image src={iconPath} width={width} height={height} alt={toolTip || "icon"} />
            {toolTip && (
                <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-gray-900 px-2.5 py-1 text-xs font-sans text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 z-50"
                >
                    {toolTip}
                </span>
            )}
        </div>
    );
}
