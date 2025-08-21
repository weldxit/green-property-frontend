"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { simplifyText } from "@/utils/uriDecode";
export default function Breadcrumb() {
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter(Boolean);

  // Do not render anything if the path is the root page
  if (pathname === "/") {
    return null;
  }

  return (
    <nav className="text-sm text-gray-600 my-4 md:mx-[17.5%] mx-[5%]">
      <ol className="flex flex-wrap items-center space-x-2">
        <li>
          <Link href="/" className="hover:underline text-blue-600">
            Home
          </Link>
        </li>

        {pathSegments.map((segment, index) => {
          const href = "/" + pathSegments.slice(0, index + 1).join("/");
          const isLast = index === pathSegments.length - 1;

          return (
            <li key={index} className="flex items-center space-x-2">
              <span>/</span>
              {isLast ? (
                <span className="capitalize">{simplifyText(segment,{toLowerCase: true})}</span>
              ) : (
                <Link
                  href={href}
                  className="hover:underline text-blue-600 capitalize"
                >
                  {simplifyText(segment, { replaceSpacesWithHyphens: true, toLowerCase: true })}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}