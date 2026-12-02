import { LuArrowUp } from "react-icons/lu";

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-10 sm:px-8 lg:px-[7%]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-fog">
          &copy; 2026 <span className="font-semibold text-snow">Hassan Abid</span>. All Rights Reserved.
        </p>
        <a
          href="#home"
          aria-label="Back to top"
          className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-line text-2xl transition duration-200 hover:-translate-y-1 hover:border-lens hover:text-lens"
        >
          <LuArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
