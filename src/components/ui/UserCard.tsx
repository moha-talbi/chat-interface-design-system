import Avatar from "./Avatar";

interface UserCardProps {
    AvatarUrl : string,
    title : string,
    subtitle : string,
    isUserProfile ?: boolean;
    children ?: React.ReactNode;
}

export default function UserCard({ AvatarUrl = "", isUserProfile = false, title, subtitle, children }: UserCardProps)
{
    return (
        <>
            <div
            className="
                relative
                flex flex-col gap-2
                items-center justify-center
                py-6
                bg-gradient-to-r from-[#102f2a] to-[#081a18]
                border-b border-white/10
            "
            >
                <div className="
                    absolute inset-0
                    bg-[radial-gradient(circle_at_top,rgba(0,255,170,0.15),transparent_70%)]
                    pointer-events-none
                "/>

                {isUserProfile && (
                    <Avatar
                        isBordered
                        size='xxxl'
                        src={AvatarUrl}
                        color="success"
                    />
                )}

                <p className="
                font-[Orbitron]
                tracking-wide
                text-emerald-300
                drop-shadow-[0_0_8px_rgba(0,255,180,0.3)]
                ">
                @{title}
                </p>

                {isUserProfile && subtitle && subtitle !== title && (
                    <p className="text-white/60 text-sm tracking-wide">
                        {subtitle}
                    </p>
                )}

            </div>

            <div className="p-8 lg:p-12 bg-black/20">
        
                <div className="flex flex-col gap-6 text-white/80">
                    {children}
                </div>

            </div>
        
        </>
    );
}