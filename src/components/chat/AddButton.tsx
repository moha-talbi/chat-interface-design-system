import React from 'react';

interface AddButtonProps{
    text : string
};

const AddButton: React.FC<AddButtonProps> = ({text}) => {
    return (
        <button 
            className="w-full bg-emerald-500/10 
                hover:bg-emerald-500/20 text-emerald-400 border 
                border-emerald-500/20 font-[Orbitron] tracking-wider text-xs h-12 
                rounded-[20px]"
        >
            {text}
        </button>
    );
}

export default AddButton;