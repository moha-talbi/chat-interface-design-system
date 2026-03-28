import { X } from "lucide-react";

interface Props {
  title: string;
  children: React.ReactNode;
  onClick ?: () => void;
}

export default function NotificationPanel({title, onClick, children}:Props){
  return(
    <div className="notify-panel">
        <div className="flex">
            <p className="notify-title">{title}</p>
            <button 
                className='absolute top-0 right-0 bg-emerald-500/10 hover:bg-emerald-500/50 hover:text-red-600 text-red-400 p-1 border-white '
                onClick={onClick}
                > 
                <X/> 
            </button>
        </div>
      {children}
    </div>
  )
}
