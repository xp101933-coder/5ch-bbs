import Link from "next/link";
import { FolderTree, Wrench, ArrowLeft } from "lucide-react";

interface HeaderProps {
    title?: string;
    showBack?: boolean;
}

export default function Header({ title = "5ch掲示板", showBack }: HeaderProps) {
    return (
        <header className="header-mobile">
            <div className="header-mobile-inner">
                {showBack ? (
                    <Link href="/" className="header-mobile-left">
                        <ArrowLeft size={18} />
                        <span>戻る</span>
                    </Link>
                ) : (
                    <Link href="/" className="header-mobile-left">
                        <FolderTree size={16} />
                        <span>板一覧</span>
                    </Link>
                )}
                <Link href="/" className="header-mobile-center">
                    <span className="header-mobile-logo">{title}</span>
                </Link>
                <button className="header-mobile-right">
                    <Wrench size={16} />
                    <span>設定</span>
                </button>
            </div>
        </header>
    );
}
