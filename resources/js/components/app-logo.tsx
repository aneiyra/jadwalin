import AppLogoIcon from './app-logo-icon';

export default function AppLogo() {
    return (
        <>
            {/* <div className="flex aspect-square size-12 items-center justify-center rounded-md">
            <img
            src="/gambar/smkn-logo.png"   // letakkan di public/logo.png
            alt="Logo Jadwalin"
            className="w-20 h-20 object-contain"
            />
            </div> */}
            <div className="ml-2 grid flex-1 text-left text-sm">
                <span className="truncate leading-tight font-bold text-red-600 text-3xl text-center">
                Agenda
                </span>
            </div>
            {/* <div className="flex aspect-square size-8 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                <AppLogoIcon className="size-5 fill-current text-white dark:text-black" />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-semibold">Jadwalin</span>
            </div> */}
        </>
    );
}
