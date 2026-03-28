import React, {useState} from "react";
import UserListItem from "./UserListItem";
import UserProfile from "../features/UserProfile";

interface Item {
    id: number;
    Avatar : string,
    Username : string,
    FullName : string,
    DateOfBirth : string,
    Status : string,
    Gender : string,
    age : number,
    RelationshipStatue: string,
    Location : string,
}

interface ScrollProps {
    items: Item[];
    title: string;
    onProfileOpen?: (user: Item) => void;
}
const IconButton = ({ icon, onClick }: { icon: React.ReactNode; onClick: () => void }) => (
    <button 
        onClick={onClick}
        className="p-2 rounded-full bg-[rgb(var(--color-primary))] text-[#0d1a18] hover:scale-110 transition-transform shadow-[0_0_15px_rgba(var(--color-primary),0.4)]"
        title="Add Friend"
        >
        {icon}
    </button>
);

const Scroll: React.FC<ScrollProps> = ({ items, title, onProfileOpen }) => {

    return (
    <div className="flex flex-col h-full">

        {/* Title */}
        <div className="px-6 pb-2">
        <h3 className="scroll-title">{title}</h3>
        </div>

        {/* Scroll Area */}
        <div className="scroll-container">

        {items.map((friend) => (
            <UserListItem
                key={friend.id} 
                user={friend} 


                menuItems={[
                { label: "View Profile", onClick: () => onProfileOpen?.(friend)},
                { label: "Send Message", onClick: () => {} },
                { label: "Block User", onClick: () => {}, isDanger: true },
                ]}
                
            />
        ))}



        </div>
    </div>
    );
};

export default Scroll;
