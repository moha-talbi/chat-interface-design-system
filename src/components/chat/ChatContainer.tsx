import React from 'react';

interface ChatContainerProps {
  children?: React.ReactNode;
}

const ChatContainer: React.FC<ChatContainerProps> = ({ children }) => {
    return (
        <div className="flex h-[90vh] w-[95vw] max-w-[1600px] overflow-hidden rounded-[30px] border border-white/10 shadow-2xl bg-[#081016]/60 backdrop-blur-3xl relative">
            {children}
        </div>
    );
}

export default ChatContainer;